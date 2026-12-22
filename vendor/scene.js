/* Built from scene/ (npm run build). Includes three.js 0.188.0, @license MIT, Copyright 2010-2026 Three.js Authors */
var FlightScene=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=`attached`,n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,ee=1030,te=1031,j=1033,M=33776,N=33777,P=33778,ne=33779,F=35840,re=35841,ie=35842,ae=35843,oe=36196,I=37492,L=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,je=36286,R=2300,Me=2301,Ne=2302,Pe=2303,z=2400,Fe=2401,B=2402,V=2500,Ie=3200,Le=`srgb`,Re=`srgb-linear`,ze=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=`300 es`,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,H(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=1234567,it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function lt(e,t,n){return e===t?0:(n-e)/(t-e)}function ut(e,t,n){return(1-n)*e+n*t}function dt(e,t,n,r){return ut(e,t,1-Math.exp(-n*r))}function ft(e,t=1){return t-Math.abs(st(e,t*2)-t)}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ht(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gt(e,t){return e+Math.random()*(t-e)}function _t(e){return e*(.5-Math.random())}function vt(e){e!==void 0&&(rt=e);let t=rt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yt(e){return e*it}function bt(e){return e*at}function xt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function St(e){return 2**Math.ceil(Math.log2(e))}function Ct(e){return 2**Math.floor(Math.log2(e))}function wt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Tt(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Et(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ot={DEG2RAD:it,RAD2DEG:at,generateUUID:ot,clamp:W,euclideanModulo:st,mapLinear:ct,inverseLerp:lt,lerp:ut,damp:dt,pingpong:ft,smoothstep:pt,smootherstep:mt,randInt:ht,randFloat:gt,randFloatSpread:_t,seededRandom:vt,degToRad:yt,radToDeg:bt,isPowerOfTwo:xt,ceilPowerOfTwo:St,floorPowerOfTwo:Ct,setQuaternionFromProperEuler:wt,normalize:Dt,denormalize:Et},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return At.copy(this).projectOnVector(e),this.sub(At)}reflect(e){return this.sub(At.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},At=new K,jt=new kt,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Mt.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Mt.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mt=new q,Nt=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pt=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ft(){let e={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ze:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Re]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var J=Ft();function It(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Lt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rt,zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rt===void 0&&(Rt=qe(`canvas`)),Rt.width=e.width,Rt.height=e.height;let t=Rt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=It(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(It(t[e]/255)*255):t[e]=It(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bt=0,Vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ht(r[t].image)):e.push(Ht(r[t]))}else e=Ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Ut=0,Wt=new K,Gt=class e extends tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=ot(),this.name=``,this.source=new Vt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wt).x}get height(){return this.source.getSize(Wt).y}get depth(){return this.source.getSize(Wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qt=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jt=class extends qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yt=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xt=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Y=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Zt.setFromMatrixColumn(e,0).length(),i=1/Zt.setFromMatrixColumn(e,1).length(),a=1/Zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($t,e,en)}lookAt(e,t,n){let r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),tn.crossVectors(n,rn),tn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),tn.crossVectors(n,rn)),tn.normalize(),nn.crossVectors(rn,tn),r[0]=tn.x,r[4]=nn.x,r[8]=rn.x,r[1]=tn.y,r[5]=nn.y,r[9]=rn.y,r[2]=tn.z,r[6]=nn.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*N,i[12]=a*w+o*O+s*te+c*P,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*N,i[13]=l*w+u*O+d*te+f*P,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*N,i[14]=p*w+m*O+h*te+g*P,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*N,i[15]=_*w+v*O+y*te+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Zt.set(r[0],r[1],r[2]).length(),o=Zt.set(r[4],r[5],r[6]).length(),s=Zt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Qt.copy(this);let c=1/a,l=1/o,u=1/s;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=l,Qt.elements[5]*=l,Qt.elements[6]*=l,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zt=new K,Qt=new Y,$t=new K(0,0,0),en=new K(1,1,1),tn=new K,nn=new K,rn=new K,an=new Y,on=new kt,sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return an.makeRotationFromQuaternion(e),this.setFromRotationMatrix(an,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return on.setFromEuler(this),this.setFromQuaternion(on,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER=`XYZ`;var cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ln=0,un=new K,dn=new kt,fn=new Y,pn=new K,mn=new K,hn=new K,gn=new kt,_n=new K(1,0,0),vn=new K(0,1,0),yn=new K(0,0,1),bn={type:`added`},xn={type:`removed`},Sn={type:`childadded`,child:null},Cn={type:`childremoved`,child:null},wn=!0,Tn=!0,En=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ln++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new sn,r=new kt,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Y},normalMatrix:{value:new q}}),this.matrix=new Y,this.matrixWorld=new Y,this.matrixAutoUpdate=wn,this.matrixWorldAutoUpdate=Tn,this.matrixWorldNeedsUpdate=!1,this.layers=new cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.multiply(dn),this}rotateOnWorldAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.premultiply(dn),this}rotateX(e){return this.rotateOnAxis(_n,e)}rotateY(e){return this.rotateOnAxis(vn,e)}rotateZ(e){return this.rotateOnAxis(yn,e)}translateOnAxis(e,t){return un.copy(e).applyQuaternion(this.quaternion),this.position.add(un.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_n,e)}translateY(e){return this.translateOnAxis(vn,e)}translateZ(e){return this.translateOnAxis(yn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pn.copy(e):pn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(mn,pn,this.up):fn.lookAt(pn,mn,this.up),this.quaternion.setFromRotationMatrix(fn),r&&(fn.extractRotation(r.matrixWorld),dn.setFromRotationMatrix(fn),this.quaternion.premultiply(dn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,e,hn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,gn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qe(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qe(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qe(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Tn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qe(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Tn=e}};En.DEFAULT_UP=new K(0,1,0);var Dn=class extends En{constructor(){super(),this.isGroup=!0,this.type=`Group`}},On={type:`move`},kn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(On)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},An={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Mn={h:0,s:0,l:0};function Nn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=st(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Nn(i,r,e+1/3),this.g=Nn(i,r,e),this.b=Nn(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=An[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return J.workingToColorSpace(Pn.copy(this),e),Math.round(W(Pn.r*255,0,255))*65536+Math.round(W(Pn.g*255,0,255))*256+Math.round(W(Pn.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,r=Pn.g,i=Pn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Le){J.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,r=Pn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Mn),jn.s===0&&(jn.h=Mn.h),Mn.s===0&&(Mn.h=jn.h);let n=ut(jn.h,Mn.h,t),r=ut(jn.s,Mn.s,t),i=ut(jn.l,Mn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new X;X.NAMES=An;var Fn=class extends En{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new K,Ln=new K,Rn=new K,zn=new K,Bn=new K,Vn=new K,Hn=new K,Un=new K,Wn=new K,Gn=new K,Kn=new Kt,qn=new Kt,Jn=new Kt,Yn=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),!dr(ur,er,tr,nr,sr)))return!1;rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return dr(t,er,tr,nr,sr)?(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],dr(t,er,tr,nr,sr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new K,new K,new K,new K,new K,new K,new K,new K],Qn=new K,$n=new Xn,er=new K,tr=new K,nr=new K,rr=new K,ir=new K,ar=new K,or=new K,sr=new K,cr=new K,lr=new K,ur=[1,0,0,0,1,0,0,0,1];function dr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fr=new K,pr=new G,mr=0,hr=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:Tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXY(t,pr.x,pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix4(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyNormalMatrix(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.transformDirection(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.round(e*t)}},gr=class extends hr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_r=class extends hr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vr=class extends hr{constructor(e,t,n){super(new Float32Array(e),t,n)}},yr=new Xn,br=new K,xr=new K,Sr=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(br,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(xr)),this.expandByPoint(br.copy(e.center).sub(xr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cr=0,wr=new Y,Tr=new En,Er=new K,Dr=new Xn,Or=new Xn,kr=new K,Ar=new K,jr=new K,Mr=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?_r:gr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wr.makeRotationFromQuaternion(e),this.applyMatrix4(wr),this}rotateX(e){return wr.makeRotationX(e),this.applyMatrix4(wr),this}rotateY(e){return wr.makeRotationY(e),this.applyMatrix4(wr),this}rotateZ(e){return wr.makeRotationZ(e),this.applyMatrix4(wr),this}translate(e,t,n){return wr.makeTranslation(e,t,n),this.applyMatrix4(wr),this}scale(e,t,n){return wr.makeScale(e,t,n),this.applyMatrix4(wr),this}lookAt(e){return Tr.lookAt(e),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new vr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,Dr.min),jr.addVectors(this.boundingBox.max,Dr.max),this.boundingBox.expandByPoint(Ar),this.boundingBox.expandByPoint(jr)):(this.boundingBox.expandByPoint(Dr.min),this.boundingBox.expandByPoint(Dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(Dr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(Dr.min,Or.min),jr.addVectors(Dr.max,Or.max),Dr.expandByPoint(Ar),Dr.expandByPoint(jr)):(Dr.expandByPoint(Or.min),Dr.expandByPoint(Or.max))}Dr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)kr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(kr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)kr.fromBufferAttribute(a,t),o&&(Er.fromBufferAttribute(e,t),kr.add(Er)),r=Math.max(r,n.distanceToSquared(kr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new hr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new hr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kr.fromBufferAttribute(e,t),kr.normalize(),e.setXYZ(t,kr.x,kr.y,kr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new hr(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=He,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Fr=new K,Ir=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix4(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyNormalMatrix(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.transformDirection(e),this.setXYZ(t,Fr.x,Fr.y,Fr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new hr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.round(e*t)}},Lr=new K,Rr=new K,zr=new q,Br=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Lr.subVectors(n,t).cross(Rr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Lr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zr.getNormalMatrix(e),r=this.coplanarPoint(Lr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vr=0,Hr=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Br().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ur=new K,Wr=new K,Gr=new K,Kr=new K,qr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wr.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Wr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=Kr.dot(this.direction),s=-Kr.dot(Gr),c=Kr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wr).addScaledVector(Gr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let n=Ur.dot(this.direction),r=Ur.dot(Ur)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,N=C/w,P=1/w,ne=T-M*D,F=E-N*D,re=O-M*A,ie=k-N*A,ae=ee-M*j,oe=te-N*j,I=ae*ie-oe*re,L=ne*oe-F*ae,se=re*F-ie*ne;if(r){if(I<0||L<0||se<0)return null}else if((I<0||L<0||se<0)&&(I>0||L>0||se>0))return null;let ce=I+L+se;if(ce===0)return null;let le=P*(I*D+L*A+se*j);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends Hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yr=new Y,Xr=new qr,Zr=new Sr,Qr=new K,$r=new K,ei=new K,ti=new K,ni=new K,ri=new K,ii=new K,ai=new G,oi=new G,si=new G,ci=new Kt,li=new Kt,ui=new K,di=new K,fi=class extends En{constructor(e=new Mr,t=new Jr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){li.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ci.fromBufferAttribute(a[e],t),o?li.addScaledVector(ci,r):li.addScaledVector(ci.sub(n),r))}n.add(li)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Xr.copy(e.ray).recast(e.near),Zr.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Zr,Qr)===null||Xr.origin.distanceToSquared(Qr)>(e.far-e.near)**2)||(Yr.copy(i).invert(),Xr.copy(e.ray).applyMatrix4(Yr),(n.boundingBox===null||Xr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=mi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=mi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=mi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=mi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;di.copy(s),di.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(di);return l<n.near||l>n.far?null:{distance:l,point:di.clone(),object:e}}function mi(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,$r),e.getVertexAttribute(`position`,c,ei),e.getVertexAttribute(`position`,l,ti);let u=pi(e,t,n,r,$r,ei,ti,ui);if(u){let t=new K;Yn.getBarycoord(ui,$r,ei,ti,t),i&&(e.getVertexAttribute(`uv`,s,ai),e.getVertexAttribute(`uv`,c,oi),e.getVertexAttribute(`uv`,l,si),u.uv=new G().addScaledVector(ai,t.x).addScaledVector(oi,t.y).addScaledVector(si,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ai),e.getVertexAttribute(`uv1`,c,oi),e.getVertexAttribute(`uv1`,l,si),u.uv1=new G().addScaledVector(ai,t.x).addScaledVector(oi,t.y).addScaledVector(si,t.z)),o&&(e.getVertexAttribute(`normal`,s,ni),e.getVertexAttribute(`normal`,c,ri),e.getVertexAttribute(`normal`,l,ii),u.normal=new K().addScaledVector(ni,t.x).addScaledVector(ri,t.y).addScaledVector(ii,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};Yn.getNormal($r,ei,ti,n.normal),u.face=n,u.barycoord=t}return u}var hi=new Kt,gi=new Kt,_i=new Kt,vi=new Kt,yi=new Kt,bi=new K,xi=new Sr,Si=new Y,Ci=new qr,wi=class extends fi{constructor(e,n){super(e,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=t,this.bindMatrix=new Y,this.bindMatrixInverse=new Y,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bi),this.boundingBox.expandByPoint(bi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bi),this.boundingSphere.expandByPoint(bi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xi.copy(this.boundingSphere),xi.applyMatrix4(r),e.ray.intersectsSphere(xi)!==!1&&(Si.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Si),(this.boundingBox===null||Ci.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ci)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(yi.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,yi),n.x=yi.x,n.y=yi.y,n.z=yi.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Kt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():H(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;gi.fromBufferAttribute(r.attributes.skinIndex,e),_i.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(hi.copy(t),t.set(0,0,0,0)):(hi.set(t.x,t.y,t.z,1),t.set(0,0,0)),hi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=_i.getComponent(e);if(r!==0){let i=gi.getComponent(e);vi.copy(hi).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(vi,r)}}return t.isVector4&&(t.w=hi.w),t.applyMatrix4(this.bindMatrixInverse)}},Ti=class extends En{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ei=class extends Gt{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Di=new Y,Oi=new Y,ki=class e{constructor(e=[],t=[]){this.uuid=ot(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){H(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Y)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Y;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Oi;Di.multiplyMatrices(i,t[r]),Di.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ei(t,e,e,E,_);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(H(`Skeleton: No bone found with UUID:`,r),i=new Ti),this.bones.push(i),this.boneInverses.push(new Y().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ai=class extends hr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ji=new Y,Mi=new Y,Ni=[],Pi=new Xn,Fi=new Y,Ii=new fi,Li=new Sr,Ri=class extends fi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Fi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Pi.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(Pi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Li.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Li)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ii.geometry=this.geometry,Ii.material=this.material,Ii.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Li.copy(this.boundingSphere),Li.applyMatrix4(n),e.ray.intersectsSphere(Li)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ji),Mi.multiplyMatrices(n,ji),Ii.matrixWorld=Mi,Ii.raycast(e,Ni);for(let e=0,n=Ni.length;e<n;e++){let n=Ni[e];n.instanceId=i,n.object=this,t.push(n)}Ni.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zi=new Sr,Bi=new G(.5,.5),Vi=new K,Hi=class{constructor(e=new Br,t=new Br,n=new Br,r=new Br,i=new Br,a=new Br){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476+Bi.distanceTo(e.center),zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Vi.x=r.normal.x>0?e.max.x:e.min.x,Vi.y=r.normal.y>0?e.max.y:e.min.y,Vi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ui=new Y,Wi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Hi),n[e].setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Hi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Gi=class extends Hr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ki=new K,qi=new K,Ji=new Y,Yi=new qr,Xi=new Sr,Zi=new K,Qi=new K,$i=class extends En{constructor(e=new Mr,t=new Gi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ki.fromBufferAttribute(t,e-1),qi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ki.distanceTo(qi);e.setAttribute(`lineDistance`,new vr(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xi.copy(n.boundingSphere),Xi.applyMatrix4(r),Xi.radius+=i,e.ray.intersectsSphere(Xi)===!1)return;Ji.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Ji);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ea(this,e,Yi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ea(this,e,Yi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ea(this,e,Yi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ea(this,e,Yi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ea(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ki.fromBufferAttribute(s,i),qi.fromBufferAttribute(s,a),n.distanceSqToSegment(Ki,qi,Zi,Qi)>r)return;Zi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Zi);if(!(c<t.near||c>t.far))return{distance:c,point:Qi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ta=new K,na=new K,ra=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ta.fromBufferAttribute(t,e),na.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ta.distanceTo(na);e.setAttribute(`lineDistance`,new vr(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ia=class extends $i{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},aa=class extends Hr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oa=new Y,sa=new qr,ca=new Sr,la=new K,ua=class extends En{constructor(e=new Mr,t=new aa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),ca.radius+=i,e.ray.intersectsSphere(ca)===!1)return;oa.copy(r).invert(),sa.copy(e.ray).applyMatrix4(oa);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);la.fromBufferAttribute(l,n),da(la,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)la.fromBufferAttribute(l,a),da(la,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function da(e,t,n,r,i,a,o){let s=sa.distanceSqToPoint(e);if(s<n){let n=new K;sa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends Gt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pa=class extends Gt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ma=class extends Gt{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ha=class extends ma{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_a=class e extends Mr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new vr(c,3)),this.setAttribute(`normal`,new vr(l,3)),this.setAttribute(`uv`,new vr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},va=class e extends Mr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new vr(u,3)),this.setAttribute(`normal`,new vr(d,3)),this.setAttribute(`uv`,new vr(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ya=class e extends Mr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new vr(p,3)),this.setAttribute(`normal`,new vr(m,3)),this.setAttribute(`uv`,new vr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ba=class e extends Mr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new vr(c,3)),this.setAttribute(`normal`,new vr(l,3)),this.setAttribute(`uv`,new vr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xa(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ca(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ca(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Sa(e){let t={};for(let n=0;n<e.length;n++){let r=xa(e[n]);for(let e in r)t[e]=r[e]}return t}function Ca(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ta(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var Ea={clone:xa,merge:Sa},Da=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ka=class extends Hr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Da,this.fragmentShader=Oa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xa(e.uniforms),this.uniformsGroups=wa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Y().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Aa=class extends ka{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ja=class extends Hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ma=class extends ja{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return W(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qe(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qe(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Na=class extends Hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pa=class extends Hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends Hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function La(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Ra(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function za(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Ba(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Va=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ha=class extends Va{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:z,endingEnd:z}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fe:i=e,o=2*t-n;break;case B:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Fe:a=e,s=2*n-t;break;case B:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ua=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Wa=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ga=class extends Va{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ja(n,t,g,y,r);i[p]=Ka(x,o,_,b,m)}return i}};function Ka(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function qa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ja(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ka(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=qa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ya=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),La(e.settings)&&(n.settings={inTangents:Ia(e.settings.inTangents,Array),outTangents:Ia(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ga(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case Ne:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return Ne;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;La(this.settings)&&(Xa(this.settings.inTangents,e),Xa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;La(this.settings)&&(Za(this.settings.inTangents,e),Za(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ne,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,La(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Xa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Za(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ya.prototype.ValueTypeName=``,Ya.prototype.TimeBufferType=Float32Array,Ya.prototype.ValueBufferType=Float32Array,Ya.prototype.DefaultInterpolation=Me;var Qa=class extends Ya{constructor(e,t,n){super(e,t,n)}};Qa.prototype.ValueTypeName=`bool`,Qa.prototype.ValueBufferType=Array,Qa.prototype.DefaultInterpolation=R,Qa.prototype.InterpolantFactoryMethodLinear=void 0,Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Ya{constructor(e,t,n,r){super(e,t,n,r)}};$a.prototype.ValueTypeName=`color`;var eo=class extends Ya{constructor(e,t,n,r){super(e,t,n,r)}};eo.prototype.ValueTypeName=`number`;var to=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},no=class extends Ya{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName=`quaternion`,no.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Ya{constructor(e,t,n){super(e,t,n)}};ro.prototype.ValueTypeName=`string`,ro.prototype.ValueBufferType=Array,ro.prototype.DefaultInterpolation=R,ro.prototype.InterpolantFactoryMethodLinear=void 0,ro.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Ya{constructor(e,t,n,r){super(e,t,n,r)}};io.prototype.ValueTypeName=`vector`;var ao=class{constructor(e=``,t=-1,n=[],r=V){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ot(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(so(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ya.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Ra(o);o=za(o,1,c),s=za(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new eo(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function oo(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return eo;case`vector`:case`vector2`:case`vector3`:case`vector4`:return io;case`color`:return $a;case`quaternion`:return no;case`bool`:case`boolean`:return Qa;case`string`:return ro}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function so(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=oo(e.type);if(e.times===void 0){let t=[],n=[];Ba(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),La(e.settings)&&(n.settings={inTangents:Ia(e.settings.inTangents,Float32Array),outTangents:Ia(e.settings.outTangents,Float32Array)}),n}var co={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(lo(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!lo(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function lo(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var uo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},fo=class{constructor(e){this.manager=e===void 0?uo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var po={},mo=class extends Error{constructor(e,t){super(e),this.response=t}},ho=class extends fo{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=co.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(po[e]!==void 0){po[e].push({onLoad:t,onProgress:n,onError:r});return}po[e]=[],po[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&H(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=po[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new mo(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{co.add(`file:${e}`,t);let n=po[e];delete po[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=po[e];if(n===void 0)throw this.manager.itemError(e),t;delete po[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},go=new WeakMap,_o=class extends fo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=co.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=go.get(a);e===void 0&&(e=[],go.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=qe(`img`);function s(){l(),t&&t(this);let n=go.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}go.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),co.remove(`image:${e}`);let n=go.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}go.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),co.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},vo=class extends fo{constructor(e){super(e)}load(e,t,n,r){let i=new Gt,a=new _o(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},yo=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bo=new Y,xo=new K,So=new K,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new Y,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xo.setFromMatrixPosition(e.matrixWorld),t.position.copy(xo),So.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(So),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new K,To=new kt,Eo=new K,Do=class extends En{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Y,this.projectionMatrix=new Y,this.projectionMatrixInverse=new Y,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,To,Eo),Eo.x===1&&Eo.y===1&&Eo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,Eo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wo,To,Eo),Eo.x===1&&Eo.y===1&&Eo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,Eo.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Oo=new K,ko=new G,Ao=new G,jo=class extends Do{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z),Oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z)}getViewSize(e,t){return this.getViewBounds(e,ko,Ao),t.subVectors(Ao,ko)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mo=class extends Co{constructor(){super(new jo(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=at*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},No=class extends yo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Mo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Po=class extends Co{constructor(){super(new jo(90,1,.5,500)),this.isPointLightShadow=!0}},Fo=class extends yo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Po}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Io=class extends Do{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lo=class extends Co{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Lo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},zo=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Bo=new WeakMap,Vo=class extends fo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&H(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&H(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=co.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Bo.has(a)===!0?(r&&r(Bo.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return co.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Bo.set(s,t),co.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});co.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ho=-90,Uo=1,Wo=class extends En{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new jo(Ho,Uo,e,t);r.layers=this.layers,this.add(r);let i=new jo(Ho,Uo,e,t);i.layers=this.layers,this.add(i);let a=new jo(Ho,Uo,e,t);a.layers=this.layers,this.add(a);let o=new jo(Ho,Uo,e,t);o.layers=this.layers,this.add(o);let s=new jo(Ho,Uo,e,t);s.layers=this.layers,this.add(s);let c=new jo(Ho,Uo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Go=class extends jo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ko=`\\[\\]\\.:\\/`,qo=RegExp(`[\\[\\]\\.:\\/]`,`g`),Jo=`[^\\[\\]\\.:\\/]`,Yo=`[^`+Ko.replace(`\\.`,``)+`]`,Xo=`((?:WC+[\\/:])*)`.replace(`WC`,Jo),Zo=`(WCOD+)?`.replace(`WCOD`,Yo),Qo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Jo),$o=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Jo),es=RegExp(`^`+Xo+Zo+Qo+$o+`$`),ts=[`material`,`materials`,`bones`,`map`],ns=[`__proto__`,`constructor`,`prototype`],rs=class{constructor(e,t,n){let r=n||is.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},is=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(qo,``)}static parseTrackName(e){let t=es.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ts.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ns.includes(r)||ns.includes(n.objectIndex)||ns.includes(i)||ns.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;U(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};is.Composite=rs,is.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},is.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},is.prototype.GetterByBindingType=[is.prototype._getValue_direct,is.prototype._getValue_array,is.prototype._getValue_arrayElement,is.prototype._getValue_toArray],is.prototype.SetterByBindingTypeAndVersioning=[[is.prototype._setValue_direct,is.prototype._setValue_direct_setNeedsUpdate,is.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[is.prototype._setValue_array,is.prototype._setValue_array_setNeedsUpdate,is.prototype._setValue_array_setMatrixWorldNeedsUpdate],[is.prototype._setValue_arrayElement,is.prototype._setValue_arrayElement_setNeedsUpdate,is.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[is.prototype._setValue_fromArray,is.prototype._setValue_fromArray_setNeedsUpdate,is.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function as(e,t,n,r){let i=os(r);switch(n){case w:return e*t;case k:return e*t/i.components*i.byteLength;case A:return e*t/i.components*i.byteLength;case ee:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:return e*t*4/i.components*i.byteLength;case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case F:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case I:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case L:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function os(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ss(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}function a(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function s(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:a,remove:o,update:s}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ls=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _a(5,5,5),i=new ka({name:`CubemapFromEquirect`,uniforms:xa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new Wo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},us=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wo(1,10,null),this._boxMesh=new fi(new _a(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ms(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ps(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ms(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ps(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ds(e,t,n){return new ls(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:Re,depthBuffer:n})}function fs(e,t,n){return new ka({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ps(e){return fs(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ms(e){return fs(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hs=256,gs=256,_s=512,vs=class{constructor(e){this._cubeMapGenerator=new us(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Ct(6/i),16),hs),o=Math.min(2*a,gs),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ds(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ys());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ct(n),gs),_s);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ds(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ys(){return fs(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Q={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},bs={basic:{uniforms:Sa([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:Sa([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:Sa([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:Sa([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:Sa([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:Sa([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:Sa([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:Sa([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:Sa([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:Sa([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:Sa([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:Sa([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:Sa([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};bs.physical={uniforms:Sa([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var xs={r:0,b:0,g:0},Ss=new Y,Cs=new q;Cs.set(-1,0,0,0,1,0,0,0,1);function ws(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vs(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new fi(new _a(1,1,1),new ka({name:`BackgroundCubeMaterial`,uniforms:xa(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ss.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cs),l.material.toneMapped=J.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fi(new ya(2,2),new ka({name:`BackgroundMaterial`,uniforms:xa(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(xs,Ta(e)),n.buffers.color.setClear(xs.r,xs.g,xs.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:_,addToRenderList:v,dispose:b}}function Ts(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Es(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Ds(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Os(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Br,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ks=256,As=3,js=20,Ms=256,Ns=16,Ps=3,Fs=new K,Is=new X,Ls=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new us(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Fs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Is));let h=new Wo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ks,Ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ks:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ds(e,!1,!1),n=Math.log2(e)-As;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ds(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rs(),this._integrationMaterial=zs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ns);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ps)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ms*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bs());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Rs(){return fs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ms}u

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
	`)}function zs(){return fs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ns}},`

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
	`)}function Bs(){return fs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${js}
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
	`)}function Vs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new ls(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ls(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ls(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Hs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Us(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_r:gr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ws(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Gs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ks(e,t,n){let r=new WeakMap,i=new Kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),v=new Yt(g,m,h,u);v.type=_,v.needsUpdate=!0;let y=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new G(m,h)},r.set(o,d);function f(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function qs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Js={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ys(e,t,n,r,i,a){let o=new Jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Mr;u.setAttribute(`position`,new vr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new vr([0,2,0,0,2,0],2));let d=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fi(u,d),p=new Io(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Jt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ma(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Js[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Xs=new Gt,Zs=new ma(1,1),Qs=new ha(1),$s=new Yt,ec=new Xt,tc=new fa,nc=[],rc=[],ic=new Float32Array(16),ac=new Float32Array(9),oc=new Float32Array(4);function sc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=nc[i];if(a===void 0&&(a=new Float32Array(i),nc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function lc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function uc(e,t){let n=rc[t];n===void 0&&(n=new Int32Array(t),rc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cc(n,t))return;e.uniform2fv(this.addr,t),lc(n,t)}}function pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cc(n,t))return;e.uniform3fv(this.addr,t),lc(n,t)}}function mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cc(n,t))return;e.uniform4fv(this.addr,t),lc(n,t)}}function hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),lc(n,t)}else{if(cc(n,r))return;oc.set(r),e.uniformMatrix2fv(this.addr,!1,oc),lc(n,r)}}function gc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),lc(n,t)}else{if(cc(n,r))return;ac.set(r),e.uniformMatrix3fv(this.addr,!1,ac),lc(n,r)}}function _c(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),lc(n,t)}else{if(cc(n,r))return;ic.set(r),e.uniformMatrix4fv(this.addr,!1,ic),lc(n,r)}}function vc(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cc(n,t))return;e.uniform2iv(this.addr,t),lc(n,t)}}function bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cc(n,t))return;e.uniform3iv(this.addr,t),lc(n,t)}}function xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cc(n,t))return;e.uniform4iv(this.addr,t),lc(n,t)}}function Sc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cc(n,t))return;e.uniform2uiv(this.addr,t),lc(n,t)}}function wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cc(n,t))return;e.uniform3uiv(this.addr,t),lc(n,t)}}function Tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cc(n,t))return;e.uniform4uiv(this.addr,t),lc(n,t)}}function Ec(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ec(Zs):Xs,n.setTexture2D(t||a,i)}function Oc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ec,i)}function kc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ec(Qs):tc,n.setTextureCube(t||a,i)}function Ac(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||$s,i)}function jc(e){switch(e){case 5126:return dc;case 35664:return fc;case 35665:return pc;case 35666:return mc;case 35674:return hc;case 35675:return gc;case 35676:return _c;case 5124:case 35670:return vc;case 35667:case 35671:return yc;case 35668:case 35672:return bc;case 35669:case 35673:return xc;case 5125:return Sc;case 36294:return Cc;case 36295:return wc;case 36296:return Tc;case 35678:case 36198:case 36298:case 36306:case 35682:return Dc;case 35679:case 36299:case 36307:return Oc;case 35680:case 36300:case 36308:case 36293:return kc;case 36289:case 36303:case 36311:case 36292:return Ac}}function Mc(e,t){e.uniform1fv(this.addr,t)}function Nc(e,t){let n=sc(t,this.size,2);e.uniform2fv(this.addr,n)}function Pc(e,t){let n=sc(t,this.size,3);e.uniform3fv(this.addr,n)}function Fc(e,t){let n=sc(t,this.size,4);e.uniform4fv(this.addr,n)}function Ic(e,t){let n=sc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Lc(e,t){let n=sc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Rc(e,t){let n=sc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zc(e,t){e.uniform1iv(this.addr,t)}function Bc(e,t){e.uniform2iv(this.addr,t)}function Vc(e,t){e.uniform3iv(this.addr,t)}function Hc(e,t){e.uniform4iv(this.addr,t)}function Uc(e,t){e.uniform1uiv(this.addr,t)}function Wc(e,t){e.uniform2uiv(this.addr,t)}function Gc(e,t){e.uniform3uiv(this.addr,t)}function Kc(e,t){e.uniform4uiv(this.addr,t)}function qc(e,t,n){let r=this.cache,i=t.length,a=uc(n,i);cc(r,a)||(e.uniform1iv(this.addr,a),lc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ec(Zs):Xs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Jc(e,t,n){let r=this.cache,i=t.length,a=uc(n,i);cc(r,a)||(e.uniform1iv(this.addr,a),lc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ec,a[e])}function Yc(e,t,n){let r=this.cache,i=t.length,a=uc(n,i);cc(r,a)||(e.uniform1iv(this.addr,a),lc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ec(Qs):tc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Xc(e,t,n){let r=this.cache,i=t.length,a=uc(n,i);cc(r,a)||(e.uniform1iv(this.addr,a),lc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||$s,a[e])}function Zc(e){switch(e){case 5126:return Mc;case 35664:return Nc;case 35665:return Pc;case 35666:return Fc;case 35674:return Ic;case 35675:return Lc;case 35676:return Rc;case 5124:case 35670:return zc;case 35667:case 35671:return Bc;case 35668:case 35672:return Vc;case 35669:case 35673:return Hc;case 5125:return Uc;case 36294:return Wc;case 36295:return Gc;case 36296:return Kc;case 35678:case 36198:case 36298:case 36306:case 35682:return qc;case 35679:case 36299:case 36307:return Jc;case 35680:case 36300:case 36308:case 36293:return Yc;case 36289:case 36303:case 36311:case 36292:return Xc}}var Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jc(t.type)}},$c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zc(t.type)}},el=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function nl(e,t){e.seq.push(t),e.map[t.id]=t}function rl(e,t,n){let r=e.name,i=r.length;for(tl.lastIndex=0;;){let a=tl.exec(r),o=tl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nl(n,l===void 0?new Qc(s,e,t):new $c(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new el(s),nl(n,e)),n=e}}}var il=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function al(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ol=37297,sl=0;function cl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ll=new q;function ul(e){J._getMatrix(ll,J.workingColorSpace,e);let t=`mat3( ${ll.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case ze:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function dl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+cl(e.getShaderSource(t),r)}return i}function fl(e,t){let n=ul(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var pl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ml(e,t){let n=pl[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var hl=new K;function gl(){return J.getLuminanceCoefficients(hl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hl.x.toFixed(4)}, ${hl.y.toFixed(4)}, ${hl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function _l(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(bl).join(`
`)}function vl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function yl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function bl(e){return e!==``}function xl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cl=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(e){return e.replace(Cl,Tl)}function Tl(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return wl(n)}var El=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(e){return e.replace(El,Ol)}function Ol(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function kl(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Al={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function jl(e){return Al[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ml={302:`ENVMAP_MODE_REFRACTION`};function Nl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ml[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Pl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Fl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Pl[e.combine]||`ENVMAP_BLENDING_NONE`}function Il(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=jl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Nl(n),d=Fl(n),f=_l(n),p=vl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(bl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(bl).join(`
`),g.length>0&&(g+=`
`)):(h=[kl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(bl).join(`
`),g=[kl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:ml(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,fl(`linearToOutputTexel`,n.outputColorSpace),gl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(bl).join(`
`)),o=wl(o),o=xl(o,n),o=Sl(o,n),s=wl(s),s=xl(s,n),s=Sl(s,n),o=Dl(o),s=Dl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=al(i,i.VERTEX_SHADER,v),x=al(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dl(i,b,`vertex`),n=dl(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new il(i,m),w=yl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ol)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ll=0,Rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zl(e),t.set(e,n)),n}},zl=class{constructor(e){this.id=Ll++,this.code=e,this.usedTimes=0}};function Bl(e){return e===1030||e===37490||e===36285}function Vl(e,t,n,r,i,a){let o=new cn,s=new Rl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=bs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,F=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,I=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,ke=he&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,R=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let z=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?z.length-1:null,envMapSize:ne?z[0].width:null,aoMap:F,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:I,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Bl(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:R,alphaHash:Me,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:F&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:I&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=bs[t];n=Ea.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Il(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Hl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ul(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ul),r.length>1&&r.sort(t||Wl),i.length>1&&i.sort(t||Wl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Kl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Gl,e.set(t,[i])):n>=r.length?(i=new Gl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ql(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new X};break;case`SpotLight`:n={position:new K,direction:new K,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function Jl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Yl=0;function Xl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Zl(e){let t=new ql,n=Jl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new Y,o=new Y;function s(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Xl);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Yl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ql(e){let t=new Zl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function $l(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ql(e),t.set(n,[a])):r>=i.length?(a=new Ql(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var eu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tu=`uniform sampler2D shadow_pass;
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
}`,nu=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],ru=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],iu=new Y,au=new K,ou=new K;function su(e,t,n){let r=new Hi,i=new G,o=new G,s=new Kt,l=new Pa,u=new Fa,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ka({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:eu,fragmentShader:tu}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new Mr;y.setAttribute(`position`,new hr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new fi(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Jt(i.x,i.y,{format:ee,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ma(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new ls(i.x),p.map.depthTexture=new ha(i.x,g)):(p.map=new Jt(i.x,i.y),p.map.depthTexture=new ma(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),au.setFromMatrixPosition(d.matrixWorld),e.position.copy(au),ou.copy(e.position),ou.add(nu[t]),e.up.copy(ru[t]),e.lookAt(ou),e.updateMatrixWorld(),n.makeTranslation(-au.x,-au.y,-au.z),iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(iu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jt(i.x,i.y,{format:ee,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cu(e,t){function n(){let t=!1,n=new Kt,r=null,i=new Kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new X(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let P=null,ne={},F=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Kt().fromArray(F),ae=new Kt().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),L(e.CULL_FACE),me(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return t===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===n&&f[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),f[e.DRAW_FRAMEBUFFER]=n,f[e.READ_FRAMEBUFFER]=n,!0):f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,!0)}function le(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),f[t]||null}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(j&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function be(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+te-1),P!==t&&(e.activeTexture(t),P=t)}function Se(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+te-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)}function Ce(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function R(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function z(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Fe(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function V(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new X(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,getBoundFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:R,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:B,uniformBlockBinding:V,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:z,viewport:Fe,reset:Ie}}function lu(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function D(e,t,n){let r=1,i=V(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ze:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){re(e.target)}function F(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,F),P(e),L(e)}function ae(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&I(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function I(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function L(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&re(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let se=0;function ce(){se=0}function le(){return se}function ue(e){se=e}function de(){let e=se;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),se+=1,e}function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,n){let r=f.get(t);if(t.isVideoTexture&&Fe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{we(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function me(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?we(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function he(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?we(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ge(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Te(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let _e={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},ve={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},ye={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function be(n,r){let i=r.magFilter,s=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||s!==1003&&s!==1004)&&Qe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=a,s=s!==1003&&s!==1006&&r.mipmaps.length>0?o:a),e.texParameteri(n,e.TEXTURE_WRAP_S,_e[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,_e[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,_e[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ve[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ve[s]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ye[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function xe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),N(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=fe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ce(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=Se(r.start,n.width,4),c=Se(t.start,n.width,4);r.start<=i+1&&s===c&&Se(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function we(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=xe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=n.colorSpace===``?null:J.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=D(n.image,!1,p.maxTextureSize);c=B(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=te(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);be(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=M(n,c);if(n.isDepthTexture)f=j(n.format===O,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&Ce(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=as(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=as(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}let i;try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=V(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=V(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Te(t,n,r){if(n.image.length!==6)return;let i=xe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=J.getPrimaries(J.workingColorSpace),s=n.colorSpace===``?null:J.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=B(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h);be(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=j(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=V(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ee(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),z(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Pe(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function De(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;z(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);z(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Oe(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ge(n.depthTexture,0):pe(n.depthTexture,0);let s=a.__webglTexture,c=Pe(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)z(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)z(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ke(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Oe(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Oe(n.__webglFramebuffer[0],t,0):Oe(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),De(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),De(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(t,n,r){let i=f.get(t);n!==void 0&&Ee(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ke(t)}function je(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,F),N(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&z(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),De(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),be(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ee(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ee(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),be(s,i),Ee(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),be(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ee(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ee(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&ke(t)}function R(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Me=[];function Ne(t){if(t.samples>0){if(z(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Me.length=0,Me.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Me.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Me))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Pe(e){return Math.min(p.maxSamples,e.samples)}function z(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Fe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function B(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function V(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=de,this.resetTextureUnits=ce,this.getTextureUnits=le,this.setTextureUnits=ue,this.setTexture2D=pe,this.setTexture2DArray=me,this.setTexture3D=he,this.setTextureCube=ge,this.rebindTextures=Ae,this.setupRenderTarget=je,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=z,this.dispose=ae}function uu(e,t){function n(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var du=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fu=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ka({vertexShader:du,fragmentShader:fu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fi(new ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new pu,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new G,k=null,A=null,ee=new jo;ee.viewport=new Kt;let te=new jo;te.viewport=new Kt;let j=[ee,te],M=new Go,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getHandSpace()};function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Jt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new ma(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Jt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=ee.near=t,M.far=te.far=ee.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ie(M,i);for(let e=0;e<a.length;e++)ie(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,M,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let oe=null;function I(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new jo,o.layers.enable(n),o.viewport=new Kt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ga,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let L=new ss;L.setAnimationLoop(I),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},hu=new Y,gu=new q;gu.set(-1,0,0,0,1,0,0,0,1);function _u(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ta(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function vu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var yu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bu=null;function xu(){return bu===null&&(bu=new Ei(yu,16,16,ee,v),bu.name=`DFG_LUT`,bu.minFilter=c,bu.magFilter=c,bu.wrapS=r,bu.wrapT=r,bu.generateMipmaps=!1,bu.needsUpdate=!0),bu}var Su=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([j,te,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,ee=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,F=null,re=null,ie=null,ae=null;this._outputColorSpace=Le;let oe=0,I=0,L=null,se=-1,ce=null,le=new Kt,ue=new Kt,de=null,fe=new X(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Kt(0,0,me,he),be=new Kt(0,0,me,he),xe=!1,Se=new Hi,Ce=new Wi,we=!1,Te=!1,Ee=new Y,De=new K,Oe=new Kt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return L===null?ge:1}let R=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,z,Fe,B,V,Ie,Re,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,Qe,et,tt,nt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,W,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),R===null){let t=`webgl2`;if(R=Me(t,e),R===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,W,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),U(`WebGLRenderer: `+e.message),e}function it(){Ne=new Hs(R),Ne.init(),tt=new uu(R,Ne),Pe=new Ds(R,Ne,e,tt),z=new cu(R,Ne),Pe.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),Fe=new Gs(R),B=new Hl,V=new lu(R,Ne,z,B,Pe,tt,Fe),Ie=new Vs(P),Re=new cs(R),nt=new Ts(R,Re),ze=new Us(R,Re,Fe,nt),Be=new qs(R,ze,Re,nt,Fe),Ze=new Ks(R,Pe,V),Ke=new Os(B),Ve=new Vl(P,Ie,Ne,Pe,nt,Ke),He=new _u(P,B),Ue=new Kl,Ge=new $l(Ne),Ye=new ws(P,Ie,z,Be,_,s),qe=new su(P,Be,Pe),rt=new vu(R,Fe,Pe,z),Qe=new Es(R,Ne,Fe),et=new Ws(R,Ne,Fe),Fe.programs=Ve.programs,P.capabilities=Pe,P.extensions=Ne,P.properties=B,P.renderLists=Ue,P.shadowMap=qe,P.state=z,P.info=Fe}S!==1009&&(N=new Ys(S,t.width,t.height,o,r,i));let at=new mu(P,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){at.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(je()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,W,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),N!==null&&N.dispose(),Ye.dispose(),Ue.dispose(),Ge.dispose(),V.dispose(),B.dispose(),Ie.dispose(),Be.dispose(),ze.dispose(),nt.dispose(),rt.dispose(),Ve.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,mt),at.removeEventListener(`sessionend`,ht),gt.stop()};function ot(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),ne=!0}function W(){Xe(`WebGLRenderer: Context Restored.`),ne=!1;let e=Fe.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;it(),Fe.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function st(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),B.remove(e)}function ut(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),(e.isShaderMaterial||e.isNodeMaterial)&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Re.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*je()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*je()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),we===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=Ge.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),Te=this.localClippingEnabled,we=Ke.init(this.clippingPlanes,Te),we===!0&&Ke.setGlobalState(this.clippingPlanes,t),F!==null&&qe.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),k=M.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new ss;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,at.setAnimationLoop(e),e===null?gt.stop():gt.start()},at.addEventListener(`sessionstart`,mt),at.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;F!==null&&F.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=N!==null&&(L===null||n)&&N.begin(P,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,L),k=Ge.get(e,M.length),k.init(t),k.state.textureUnits=V.getTextureUnits(),M.push(k),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,We,t.reversedDepth),Te=this.localClippingEnabled,we=Ke.init(this.clippingPlanes,Te),O=Ue.get(e,ee.length),O.init(),ee.push(O),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,P.sortObjects)}_t(e,t,0,P.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),P.sortObjects===!0&&O.sort(_e,ve),Ae=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ae&&Ye.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Ke.beginShadows();let i=k.state.shadowsArray;if(qe.render(i,e,t),we===!0&&Ke.endShadows(),(r&&N.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}Ae&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(O,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Ae&&Ye.render(e),vt(O,e,t)}L!==null&&I===0&&(V.updateMultisampleRenderTarget(L),V.updateRenderTargetMipmap(L)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),nt.resetDefaultState(),se=-1,ce=null,M.pop(),M.length>0?(k=M[M.length-1],V.setTextureUnits(k.state.textureUnits),we===!0&&Ke.setGlobalState(P.clippingPlanes,k.state.camera)):k=null,ee.pop(),O=ee.length>0?ee[ee.length-1]:null,F!==null&&F.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Be.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&O.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),we===!0&&Ke.setGlobalState(P.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Jt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(fe),pe=P.getClearAlpha(),pe<1&&P.setClearColor(16777215,.5),P.clear(),Ae&&Ye.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),we===!0&&Ke.setGlobalState(P.clippingPlanes,r),bt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),P.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=ke);let r=B.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Ve.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Et(e,s),r.needsLights=G(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=il.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=ke),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:J.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=k.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;Ke.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,V),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,V),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=xu()),w){if(E.setValue(R,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Ot(O,T),a&&r.fog===!0&&He.refreshFogUniforms(O,a),He.refreshMaterialUniforms(O,r,ge,he,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}il.upload(R,Tt(v),O,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(il.upload(R,Tt(v),O,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,S),rt.bind(n,S)}}return S}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function G(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,oe=t,I=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function kt(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=kt(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tt.convert(u),tt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await $e(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,I=0,L=null,z.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}};new Int32Array(new Float64Array(1).buffer);function Cu(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function wu(e){let t=new Map,n=new Map,r=e.clone();return Tu(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Tu(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Tu(e.children[r],t.children[r],n)}var Eu=class extends fo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Mu(e)}),this.register(function(e){return new Nu(e)}),this.register(function(e){return new Pu(e)}),this.register(function(e){return new Uu(e)}),this.register(function(e){return new Wu(e)}),this.register(function(e){return new Gu(e)}),this.register(function(e){return new Iu(e)}),this.register(function(e){return new Lu(e)}),this.register(function(e){return new Ru(e)}),this.register(function(e){return new zu(e)}),this.register(function(e){return new ju(e)}),this.register(function(e){return new Bu(e)}),this.register(function(e){return new Fu(e)}),this.register(function(e){return new Hu(e)}),this.register(function(e){return new Vu(e)}),this.register(function(e){return new ku(e)}),this.register(function(e){return new Ku(e,$.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ku(e,$.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new qu(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=zo.extractUrlBase(e);a=zo.resolveURL(t,this.path)}else a=zo.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new ho(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Ju){try{a[$.KHR_BINARY_GLTF]=new Zu(e)}catch(e){r&&r(e);return}i=JSON.parse(a[$.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Cd(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case $.KHR_MATERIALS_UNLIT:a[t]=new Au;break;case $.KHR_DRACO_MESH_COMPRESSION:a[t]=new Qu(i,this.dracoLoader);break;case $.KHR_TEXTURE_TRANSFORM:a[t]=new $u;break;case $.KHR_MESH_QUANTIZATION:a[t]=new ed;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Du(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Ou(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var $={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ku=class{constructor(e){this.parser=e,this.name=$.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new X(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Re);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Ro(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Fo(s),o.distance=c;break;case`spot`:o=new No(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),hd(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Au=class{constructor(){this.name=$.KHR_MATERIALS_UNLIT}getMaterialType(){return Jr}extendParams(e,t,n){let r=[];e.color=new X(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Re),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Le))}return Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new G(e,e)}return Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new X(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Re)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Le)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new X().setRGB(i[0],i[1],i[2],Re),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IOR}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new X().setRGB(i[0],i[1],i[2],Re),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Le)),Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=$.EXT_MATERIALS_BUMP}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ou(this.parser,e,this.name)===null?null:Ma}extendMaterialParams(e,t){let n=Ou(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=$.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Wu=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Gu=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ku=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},qu=class{constructor(e){this.name=$.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==id.TRIANGLES&&e.mode!==id.TRIANGLE_STRIP&&e.mode!==id.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Y,n=new K,a=new kt,s=new K(1,1,1),c=new Ri(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Ai(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Mr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Ai(t.array,t.itemSize,t.normalized))}En.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Ju=`glTF`,Yu=12,Xu={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=$.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yu),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ju)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Yu,i=new DataView(e,Yu),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Xu.JSON){let r=new Uint8Array(e,Yu+a,t);this.content=n.decode(r)}else if(r===Xu.BIN){let n=Yu+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Qu=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=$.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=ld[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=ld[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=ad[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Re,n)})})}},$u=class{constructor(){this.name=$.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ed=class{constructor(){this.name=$.KHR_MESH_QUANTIZATION}},td=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},nd=new kt,rd=class extends td{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return nd.fromArray(i).normalize().toArray(i),i}},id={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ad={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},od={9728:a,9729:c,9984:o,9985:l,9986:s,9987:u},sd={33071:r,33648:i,10497:n},cd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},ud={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},dd={CUBICSPLINE:void 0,LINEAR:Me,STEP:R},fd={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function pd(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ja({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function md(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function hd(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function gd(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function _d(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function vd(e){let t,n=e.extensions&&e.extensions[$.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+yd(n.attributes):e.indices+`:`+yd(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+yd(e.targets[n]);return t}function yd(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function bd(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function xd(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Sd=new Y,Cd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Du,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new vo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Vo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ho(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return md(i,a,r),hd(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(zo.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=cd[r.type],t=ad[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new hr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=cd[r.type],o=ad[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Nr(f,u/s),t.cache.add(n,c)),p=new Ir(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new hr(f,a,d);if(r.sparse!==void 0){let t=cd.SCALAR,n=ad[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new hr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=od[n.magFilter]||1006,t.minFilter=od[n.minFilter]||1008,t.wrapS=sd[n.wrapS]||1e3,t.wrapT=sd[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Gt(e);t.needsUpdate=!0,n(t)}),t.load(zo.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),hd(e,a),e.userData.mimeType=a.mimeType||xd(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[$.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[$.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[$.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new aa,Hr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Gi,Hr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ja}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[$.KHR_MATERIALS_UNLIT]){let e=r[$.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new X(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Re),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Le)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||fd.OPAQUE;if(l===fd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===fd.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Jr&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new G(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Jr&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Jr){let e=i.emissiveFactor;o.emissive=new X().setRGB(e[0],e[1],e[2],Re)}return i.emissiveTexture!==void 0&&a!==Jr&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Le)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),hd(n,i),t.associations.set(n,{materials:e}),i.extensions&&md(r,n,i),n})}createUniqueName(e){let t=is.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[$.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Td(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=vd(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[$.KHR_DRACO_MESH_COMPRESSION]?i(o):Td(new Mr,o,t),o.mode===id.TRIANGLE_STRIP?e=e.then(e=>Cu(e,1)):o.mode===id.TRIANGLE_FAN&&(e=e.then(e=>Cu(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?pd(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===id.TRIANGLES||u.mode===id.TRIANGLE_STRIP||u.mode===id.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new wi(l,f):new fi(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===id.LINES)d=new ra(l,f);else if(u.mode===id.LINE_STRIP)d=new $i(l,f);else if(u.mode===id.LINE_LOOP)d=new ia(l,f);else if(u.mode===id.POINTS)d=new ua(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&_d(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),hd(d,i),u.extensions&&md(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&md(r,c[0],i),c[0];let l=new Dn;i.extensions&&md(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new jo(Ot.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Io(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hd(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Y;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ki(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ao(i,void 0,l);return hd(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Sd)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new K().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ti:t.length>1?new Dn:t.length===1?t[0]:new En,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),hd(o,i),i.extensions&&md(n,o,i),i.matrix!==void 0){let e=new Y;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Dn;n.name&&(i.name=r.createUniqueName(n.name)),hd(i,n),n.extensions&&md(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(wu(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Hr||e instanceof Gt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}ud[i.path]===ud.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(ud[i.path]){case ud.weights:l=eo;break;case ud.rotation:l=no;break;case ud.translation:case ud.scale:l=io;break;default:switch(n.itemSize){case 1:l=eo;break;default:l=io}}let u=r.interpolation===void 0?Me:dd[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+ud[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=bd(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof no?rd:td)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wd(e,t,n){let r=t.attributes,i=new Xn;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new K(t[0],t[1],t[2]),new K(a[0],a[1],a[2])),e.normalized){let t=bd(ad[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new K,t=new K;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=bd(ad[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Sr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Td(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=ld[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return J.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${J.workingColorSpace}" not supported.`),hd(e,t),wd(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:gd(e,t.targets,n)})}var Ed=class extends Fn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new _a;e.deleteAttribute(`uv`);let t=new ja({side:1}),n=new ja,r=new Fo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new fi(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Ri(e,n,6),o=new En;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new fi(e,Dd(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new fi(e,Dd(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new fi(e,Dd(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new fi(e,Dd(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new fi(e,Dd(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new fi(e,Dd(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Dd(e){return new Na({color:0,emissive:16777215,emissiveIntensity:e})}var Od=`data:model/gltf-binary;base64,Z2xURgIAAADMGAIA+CMAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjUuMSIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjMzNiwiYnVmZmVyVmlldyI6MCwiYnl0ZU9mZnNldCI6MH0seyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjQ2NDQsImJ1ZmZlclZpZXciOjAsImJ5dGVPZmZzZXQiOjY3Mn0seyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjk3MiwiYnVmZmVyVmlldyI6MCwiYnl0ZU9mZnNldCI6OTk2MH0seyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjg1MiwiYnVmZmVyVmlldyI6MCwiYnl0ZU9mZnNldCI6MTE5MDR9LHsidHlwZSI6IlNDQUxBUiIsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo2NDgsImJ1ZmZlclZpZXciOjAsImJ5dGVPZmZzZXQiOjEzNjA4fSx7InR5cGUiOiJTQ0FMQVIiLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTA4MCwiYnVmZmVyVmlldyI6MCwiYnl0ZU9mZnNldCI6MTQ5MDR9LHsidHlwZSI6IlNDQUxBUiIsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjoxMjQ4LCJidWZmZXJWaWV3IjowLCJieXRlT2Zmc2V0IjoxNzA2NH0seyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjY5NzIsImJ1ZmZlclZpZXciOjAsImJ5dGVPZmZzZXQiOjE5NTYwfSx7InR5cGUiOiJTQ0FMQVIiLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6NzgwLCJidWZmZXJWaWV3IjowLCJieXRlT2Zmc2V0IjozMzUwNH0seyJ0eXBlIjoiVkVDMyIsImNvbXBvbmVudFR5cGUiOjUxMjIsImNvdW50IjoxOTIsIm1heCI6WzMyNzY3LDIyMjUwLDEwMzMzXSwibWluIjpbLTMyNzY3LC0yMjI1MCwtMTAzMzNdLCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3IjoxLCJieXRlT2Zmc2V0IjowfSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjE5Miwibm9ybWFsaXplZCI6dHJ1ZSwiYnVmZmVyVmlldyI6MSwiYnl0ZU9mZnNldCI6OH0seyJ0eXBlIjoiVkVDMyIsImNvbXBvbmVudFR5cGUiOjUxMjIsImNvdW50IjoxNzI4LCJtYXgiOlszMjc2NywxMDE3NywyODc5NV0sIm1pbiI6Wy0zMjc2NywtMTAxNzcsLTI4Nzk1XSwibm9ybWFsaXplZCI6dHJ1ZSwiYnVmZmVyVmlldyI6MiwiYnl0ZU9mZnNldCI6MH0seyJ0eXBlIjoiVkVDMyIsImNvbXBvbmVudFR5cGUiOjUxMjIsImNvdW50IjoxNzI4LCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3IjoyLCJieXRlT2Zmc2V0Ijo4fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjI4OCwibWF4IjpbMzI3NjcsMjQzNTQsMjMwMjZdLCJtaW4iOlstMzI3NjcsLTI0MzU0LC0yMzAyNl0sIm5vcm1hbGl6ZWQiOnRydWUsImJ1ZmZlclZpZXciOjMsImJ5dGVPZmZzZXQiOjB9LHsidHlwZSI6IlZFQzMiLCJjb21wb25lbnRUeXBlIjo1MTIyLCJjb3VudCI6Mjg4LCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3IjozLCJieXRlT2Zmc2V0Ijo4fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjE5MiwibWF4IjpbMzI3NjcsMzI3NjcsMTU0MjFdLCJtaW4iOlstMzI3NjcsLTMyNzY3LC0xNTQyMV0sIm5vcm1hbGl6ZWQiOnRydWUsImJ1ZmZlclZpZXciOjQsImJ5dGVPZmZzZXQiOjB9LHsidHlwZSI6IlZFQzMiLCJjb21wb25lbnRUeXBlIjo1MTIyLCJjb3VudCI6MTkyLCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3Ijo0LCJieXRlT2Zmc2V0Ijo4fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjE5MiwibWF4IjpbMTQ0MTcsNDk2MCwzMjc2N10sIm1pbiI6Wy0xNDQxNywtNDk2MCwtMzI3NjddLCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3Ijo1LCJieXRlT2Zmc2V0IjowfSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjE5Miwibm9ybWFsaXplZCI6dHJ1ZSwiYnVmZmVyVmlldyI6NSwiYnl0ZU9mZnNldCI6OH0seyJ0eXBlIjoiVkVDMyIsImNvbXBvbmVudFR5cGUiOjUxMjIsImNvdW50Ijo0MzIsIm1heCI6WzMyNzY3LDUzMiwyODM3NV0sIm1pbiI6Wy0zMjc2NywtNTMyLC0yODM3NV0sIm5vcm1hbGl6ZWQiOnRydWUsImJ1ZmZlclZpZXciOjYsImJ5dGVPZmZzZXQiOjB9LHsidHlwZSI6IlZFQzMiLCJjb21wb25lbnRUeXBlIjo1MTIyLCJjb3VudCI6NDMyLCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3Ijo2LCJieXRlT2Zmc2V0Ijo4fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjQ1NiwibWF4IjpbMzI3NjcsODU2NSwyMzIxNF0sIm1pbiI6Wy0zMjc2NywtODU2NSwtMjMyMTRdLCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3Ijo3LCJieXRlT2Zmc2V0IjowfSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjQ1Niwibm9ybWFsaXplZCI6dHJ1ZSwiYnVmZmVyVmlldyI6NywiYnl0ZU9mZnNldCI6OH0seyJ0eXBlIjoiVkVDMyIsImNvbXBvbmVudFR5cGUiOjUxMjIsImNvdW50IjoxODU2LCJtYXgiOlszMjc2NywzMTQ0LDI4NzExXSwibWluIjpbLTMyNzY3LC0zMTQ0LC0yODcxMV0sIm5vcm1hbGl6ZWQiOnRydWUsImJ1ZmZlclZpZXciOjgsImJ5dGVPZmZzZXQiOjB9LHsidHlwZSI6IlZFQzMiLCJjb21wb25lbnRUeXBlIjo1MTIyLCJjb3VudCI6MTg1Niwibm9ybWFsaXplZCI6dHJ1ZSwiYnVmZmVyVmlldyI6OCwiYnl0ZU9mZnNldCI6OH0seyJ0eXBlIjoiVkVDMyIsImNvbXBvbmVudFR5cGUiOjUxMjIsImNvdW50IjoyNDIsIm1heCI6WzMyNzY3LDEzNjAsMzg4OF0sIm1pbiI6Wy0zMjc2NywtMTM2MCwtMzg4OF0sIm5vcm1hbGl6ZWQiOnRydWUsImJ1ZmZlclZpZXciOjksImJ5dGVPZmZzZXQiOjB9LHsidHlwZSI6IlZFQzMiLCJjb21wb25lbnRUeXBlIjo1MTIyLCJjb3VudCI6MjQyLCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3Ijo5LCJieXRlT2Zmc2V0Ijo4fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjI0MiwibWF4IjpbMzI3NjcsMTM2MCwzODg4XSwibWluIjpbLTMyNzY3LC0xMzYwLC0zODg4XSwibm9ybWFsaXplZCI6dHJ1ZSwiYnVmZmVyVmlldyI6MTAsImJ5dGVPZmZzZXQiOjB9LHsidHlwZSI6IlZFQzMiLCJjb21wb25lbnRUeXBlIjo1MTIyLCJjb3VudCI6MjQyLCJub3JtYWxpemVkIjp0cnVlLCJidWZmZXJWaWV3IjoxMCwiYnl0ZU9mZnNldCI6OH1dLCJidWZmZXJWaWV3cyI6W3siYnVmZmVyIjowLCJieXRlT2Zmc2V0IjowLCJieXRlTGVuZ3RoIjozNTA2NCwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjM1MDY0LCJieXRlTGVuZ3RoIjozMDcyLCJieXRlU3RyaWRlIjoxNiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjM4MTM2LCJieXRlTGVuZ3RoIjoyNzY0OCwiYnl0ZVN0cmlkZSI6MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo2NTc4NCwiYnl0ZUxlbmd0aCI6NDYwOCwiYnl0ZVN0cmlkZSI6MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo3MDM5MiwiYnl0ZUxlbmd0aCI6MzA3MiwiYnl0ZVN0cmlkZSI6MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo3MzQ2NCwiYnl0ZUxlbmd0aCI6MzA3MiwiYnl0ZVN0cmlkZSI6MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo3NjUzNiwiYnl0ZUxlbmd0aCI6NjkxMiwiYnl0ZVN0cmlkZSI6MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo4MzQ0OCwiYnl0ZUxlbmd0aCI6NzI5NiwiYnl0ZVN0cmlkZSI6MTYsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo5MDc0NCwiYnl0ZUxlbmd0aCI6Mjk2OTYsImJ5dGVTdHJpZGUiOjE2LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MTIwNDQwLCJieXRlTGVuZ3RoIjozODcyLCJieXRlU3RyaWRlIjoxNiwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjEyNDMxMiwiYnl0ZUxlbmd0aCI6Mzg3MiwiYnl0ZVN0cmlkZSI6MTYsInRhcmdldCI6MzQ5NjJ9XSwiYnVmZmVycyI6W3siYnl0ZUxlbmd0aCI6MTI4MTg0fV0sIm1hdGVyaWFscyI6W3sibmFtZSI6IkNhcmJvbiIsImRvdWJsZVNpZGVkIjp0cnVlLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjAyOTk5OTk5OTMyOTQ0Nzc0NiwwLjAzNDAwMDAwMTg0Nzc0Mzk5LDAuMDM5OTk5OTk5MTA1OTMwMzMsMV0sInJvdWdobmVzc0ZhY3RvciI6MC41LCJtZXRhbGxpY0ZhY3RvciI6MC4zMDAwMDAwMTE5MjA5Mjg5Nn19LHsibmFtZSI6IkdsYXNzIiwiZG91YmxlU2lkZWQiOnRydWUsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMDE5OTk5OTk5NTUyOTY1MTY0LDAuMDUwMDAwMDAwNzQ1MDU4MDYsMC4wNzk5OTk5OTgyMTE4NjA2NiwxXSwicm91Z2huZXNzRmFjdG9yIjowLjA3OTk5OTk5ODIxMTg2MDY2LCJtZXRhbGxpY0ZhY3RvciI6MC42MDAwMDAwMjM4NDE4NTc5fX0seyJuYW1lIjoiU2hlbGwiLCJkb3VibGVTaWRlZCI6dHJ1ZSwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC42MjAwMDAwMDQ3NjgzNzE2LDAuNjYwMDAwMDI2MjI2MDQzNywwLjY4OTk5OTk5NzYxNTgxNDIsMV0sInJvdWdobmVzc0ZhY3RvciI6MC40NDk5OTk5ODgwNzkwNzEwNCwibWV0YWxsaWNGYWN0b3IiOjAuMTAwMDAwMDAxNDkwMTE2MTJ9fSx7Im5hbWUiOiJMYW1wIiwiZG91YmxlU2lkZWQiOnRydWUsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMzAwMDAwMDExOTIwOTI4OTYsMC42NDk5OTk5NzYxNTgxNDIxLDEsMV0sInJvdWdobmVzc0ZhY3RvciI6MC4zMDAwMDAwMTE5MjA5Mjg5NiwibWV0YWxsaWNGYWN0b3IiOjB9fSx7Im5hbWUiOiJPcmFuZ2UiLCJkb3VibGVTaWRlZCI6dHJ1ZSwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMSwwLjE4OTk5OTk5NzYxNTgxNDIsMC4wMDk5OTk5OTk3NzY0ODI1ODIsMV0sInJvdWdobmVzc0ZhY3RvciI6MC40MDAwMDAwMDU5NjA0NjQ1LCJtZXRhbGxpY0ZhY3RvciI6MH19LHsibmFtZSI6IlN0ZWVsIiwiZG91YmxlU2lkZWQiOnRydWUsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuNSwwLjUyOTk5OTk3MTM4OTc3MDUsMC41NjAwMDAwMDIzODQxODU4LDFdLCJyb3VnaG5lc3NGYWN0b3IiOjAuMzAwMDAwMDExOTIwOTI4OTZ9fV0sIm1lc2hlcyI6W3sibmFtZSI6IkFudGVubmFzIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6OSwiTk9STUFMIjoxMH0sIm1vZGUiOjQsIm1hdGVyaWFsIjowLCJpbmRpY2VzIjowfV19LHsibmFtZSI6IkZyYW1lIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MTEsIk5PUk1BTCI6MTJ9LCJtb2RlIjo0LCJtYXRlcmlhbCI6MCwiaW5kaWNlcyI6MX1dfSx7Im5hbWUiOiJHaW1iYWxCb2R5IiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MTMsIk5PUk1BTCI6MTR9LCJtb2RlIjo0LCJtYXRlcmlhbCI6MCwiaW5kaWNlcyI6Mn1dfSx7Im5hbWUiOiJMZW5zIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MTUsIk5PUk1BTCI6MTZ9LCJtb2RlIjo0LCJtYXRlcmlhbCI6MSwiaW5kaWNlcyI6M31dfSx7Im5hbWUiOiJIdWxsIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MTcsIk5PUk1BTCI6MTh9LCJtb2RlIjo0LCJtYXRlcmlhbCI6MiwiaW5kaWNlcyI6NH1dfSx7Im5hbWUiOiJMYW1wcyIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjE5LCJOT1JNQUwiOjIwfSwibW9kZSI6NCwibWF0ZXJpYWwiOjMsImluZGljZXMiOjV9XX0seyJuYW1lIjoiTWFya3MiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoyMSwiTk9STUFMIjoyMn0sIm1vZGUiOjQsIm1hdGVyaWFsIjo0LCJpbmRpY2VzIjo2fV19LHsibmFtZSI6Ik1vdG9ycyIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjIzLCJOT1JNQUwiOjI0fSwibW9kZSI6NCwibWF0ZXJpYWwiOjUsImluZGljZXMiOjd9XX0seyJuYW1lIjoiQmxhZGUwIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MjUsIk5PUk1BTCI6MjZ9LCJtb2RlIjo0LCJtYXRlcmlhbCI6NCwiaW5kaWNlcyI6OH1dfSx7Im5hbWUiOiJCbGFkZTEiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoyNywiTk9STUFMIjoyOH0sIm1vZGUiOjQsIm1hdGVyaWFsIjo0LCJpbmRpY2VzIjo4fV19LHsibmFtZSI6IkJsYWRlMiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI1LCJOT1JNQUwiOjI2fSwibW9kZSI6NCwibWF0ZXJpYWwiOjAsImluZGljZXMiOjh9XX0seyJuYW1lIjoiQmxhZGUzIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MjcsIk5PUk1BTCI6Mjh9LCJtb2RlIjo0LCJtYXRlcmlhbCI6MCwiaW5kaWNlcyI6OH1dfV0sIm5vZGVzIjpbeyJuYW1lIjoiQW50ZW5uYXMiLCJ0cmFuc2xhdGlvbiI6WzAsMC40MDQ5MTk1MjAwMjA0ODQ5LDAuOTMwMjgyMTE1OTM2Mjc5M10sInNjYWxlIjpbMC40NjAwMDAwMDgzNDQ2NTAyNywwLjQ2MDAwMDAwODM0NDY1MDI3LDAuNDYwMDAwMDA4MzQ0NjUwMjddLCJtZXNoIjowfSx7Im5hbWUiOiJGcmFtZSIsInRyYW5zbGF0aW9uIjpbMCwtMC4xNDI1MDAwMjgwMTQxODMwNCwwXSwic2NhbGUiOlsxLjY1MDAwMDA5NTM2NzQzMTYsMS42NTAwMDAwOTUzNjc0MzE2LDEuNjUwMDAwMDk1MzY3NDMxNl0sIm1lc2giOjF9LHsibmFtZSI6IkdpbWJhbEJvZHkiLCJ0cmFuc2xhdGlvbiI6Wy0wLjAxNTAwMDAwMDU5NjA0NjQ0OCwtMC4wMDI0OTk5OTc2MTU4MTQyMDksLTAuMDMwMDAwMDAxMTkyMDkyODk2XSwic2NhbGUiOlswLjE4NTAwMDAwMjM4NDE4NTgsMC4xODUwMDAwMDIzODQxODU4LDAuMTg1MDAwMDAyMzg0MTg1OF0sIm1lc2giOjJ9LHsibmFtZSI6IkxlbnMiLCJ0cmFuc2xhdGlvbiI6WzAsLTAuMDMwMDAwMDAxMTkyMDkyODk2LC0wLjE4MDAwMDAwNzE1MjU1NzM3XSwic2NhbGUiOlswLjA4NTAwMDAwMDg5NDA2OTY3LDAuMDg1MDAwMDAwODk0MDY5NjcsMC4wODUwMDAwMDA4OTQwNjk2N10sIm1lc2giOjN9LHsibmFtZSI6IkdpbWJhbCIsInRyYW5zbGF0aW9uIjpbMCwtMC4yMzk5OTk5OTQ2MzU1ODE5NywtMS4wMTk5OTk5ODA5MjY1MTM3XSwiY2hpbGRyZW4iOlsyLDNdfSx7Im5hbWUiOiJIdWxsIiwidHJhbnNsYXRpb24iOlswLDAuMDE5OTk5OTk1ODI3Njc0ODY2LC0wLjE2NjY3NDQzNTEzODcwMjRdLCJzY2FsZSI6WzAuOTkwOTE4MjE5MDg5NTA4MSwwLjk5MDkxODIxOTA4OTUwODEsMC45OTA5MTgyMTkwODk1MDgxXSwibWVzaCI6NH0seyJuYW1lIjoiTGFtcHMiLCJ0cmFuc2xhdGlvbiI6WzAsMC4wMzEyNDk5OTg2MDMwMTYxMzgsMF0sInNjYWxlIjpbMS42MTM3ODY5MzU4MDYyNzQ0LDEuNjEzNzg2OTM1ODA2Mjc0NCwxLjYxMzc4NjkzNTgwNjI3NDRdLCJtZXNoIjo1fSx7Im5hbWUiOiJNYXJrcyIsInRyYW5zbGF0aW9uIjpbMCwtMC4yMzc1MDAwMDQ0NzAzNDgzNiwtMC4yODI1MDAwMjg2MTAyMjk1XSwic2NhbGUiOlsxLjY1NTAwMDA5MDU5OTA2LDEuNjU1MDAwMDkwNTk5MDYsMS42NTUwMDAwOTA1OTkwNl0sIm1lc2giOjZ9LHsibmFtZSI6Ik1vdG9ycyIsInRyYW5zbGF0aW9uIjpbMCwwLjE3NTAwMDAwNDQ3MDM0ODM2LDBdLCJzY2FsZSI6WzEuNjE1MDAwMDA5NTM2NzQzMiwxLjYxNTAwMDAwOTUzNjc0MzIsMS42MTUwMDAwMDk1MzY3NDMyXSwibWVzaCI6N30seyJuYW1lIjoiQmxhZGUwIiwidHJhbnNsYXRpb24iOlswLDAuMDAxNDQ1MTgxNjY3ODA0NzE4LC0xLjQ5MDExNjExOTM4NDc2NTZlLThdLCJzY2FsZSI6WzAuOTMwMDAwMDA3MTUyNTU3NCwwLjkzMDAwMDAwNzE1MjU1NzQsMC45MzAwMDAwMDcxNTI1NTc0XSwibWVzaCI6OH0seyJuYW1lIjoiUHJvcDAiLCJ0cmFuc2xhdGlvbiI6WzEuNDUwMDAwMDQ3NjgzNzE1OCwwLjMzMDAwMDAxMzExMzAyMTg1LC0xLjI1XSwiY2hpbGRyZW4iOls5XX0seyJuYW1lIjoiQmxhZGUxIiwidHJhbnNsYXRpb24iOlswLDAuMDAxNDQ1MTgxNjY3ODA0NzE4LC0xLjQ5MDExNjExOTM4NDc2NTZlLThdLCJzY2FsZSI6WzAuOTMwMDAwMDA3MTUyNTU3NCwwLjkzMDAwMDAwNzE1MjU1NzQsMC45MzAwMDAwMDcxNTI1NTc0XSwibWVzaCI6OX0seyJuYW1lIjoiUHJvcDEiLCJ0cmFuc2xhdGlvbiI6Wy0xLjQ1MDAwMDA0NzY4MzcxNTgsMC4zMzAwMDAwMTMxMTMwMjE4NSwtMS4yNV0sImNoaWxkcmVuIjpbMTFdfSx7Im5hbWUiOiJCbGFkZTIiLCJ0cmFuc2xhdGlvbiI6WzAsMC4wMDE0NDUxODE2Njc4MDQ3MTgsLTEuNDkwMTE2MTE5Mzg0NzY1NmUtOF0sInNjYWxlIjpbMC45MzAwMDAwMDcxNTI1NTc0LDAuOTMwMDAwMDA3MTUyNTU3NCwwLjkzMDAwMDAwNzE1MjU1NzRdLCJtZXNoIjoxMH0seyJuYW1lIjoiUHJvcDIiLCJ0cmFuc2xhdGlvbiI6Wy0xLjQ1MDAwMDA0NzY4MzcxNTgsMC4zMzAwMDAwMTMxMTMwMjE4NSwxLjI1XSwiY2hpbGRyZW4iOlsxM119LHsibmFtZSI6IkJsYWRlMyIsInRyYW5zbGF0aW9uIjpbMCwwLjAwMTQ0NTE4MTY2NzgwNDcxOCwtMS40OTAxMTYxMTkzODQ3NjU2ZS04XSwic2NhbGUiOlswLjkzMDAwMDAwNzE1MjU1NzQsMC45MzAwMDAwMDcxNTI1NTc0LDAuOTMwMDAwMDA3MTUyNTU3NF0sIm1lc2giOjExfSx7Im5hbWUiOiJQcm9wMyIsInRyYW5zbGF0aW9uIjpbMS40NTAwMDAwNDc2ODM3MTU4LDAuMzMwMDAwMDEzMTEzMDIxODUsMS4yNV0sImNoaWxkcmVuIjpbMTVdfV0sInNjZW5lcyI6W3sibmFtZSI6IlNjZW5lIiwibm9kZXMiOlswLDEsNCw1LDYsNyw4LDEwLDEyLDE0LDE2XX1dLCJzY2VuZSI6MCwiZXh0ZW5zaW9uc1VzZWQiOlsiS0hSX21lc2hfcXVhbnRpemF0aW9uIl0sImV4dGVuc2lvbnNSZXF1aXJlZCI6WyJLSFJfbWVzaF9xdWFudGl6YXRpb24iXX0guPQBAEJJTgAAAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAYABkAGgAaABsAHAAcAB0AHgAeAB8AGAAYABoAHAAcAB4AGAAgACEAIgAgACIAIwAkACUAJgAkACYAJwAoACkAKgAqACsALAAsAC0ALgAuAC8AKAAoACoALAAsAC4AKAAwADEAMgAwADIAMwA0ADUANgA0ADYANwA4ADkAOgA4ADoAOwA8AD0APgA8AD4APwBAAEEAQgBAAEIAQwBEAEUARgBEAEYARwBIAEkASgBKAEsATABMAE0ATgBOAE8ASABIAEoATABMAE4ASABQAFEAUgBQAFIAUwBUAFUAVgBUAFYAVwBYAFkAWgBaAFsAXABcAF0AXgBeAF8AWABYAFoAXABcAF4AWABgAGEAYgBgAGIAYwBkAGUAZgBkAGYAZwBoAGkAagBoAGoAawBsAG0AbgBsAG4AbwBwAHEAcgBwAHIAcwB0AHUAdgB0AHYAdwB4AHkAegB6AHsAfAB8AH0AfgB+AH8AeAB4AHoAfAB8AH4AeACAAIEAggCAAIIAgwCEAIUAhgCEAIYAhwCIAIkAigCKAIsAjACMAI0AjgCOAI8AiACIAIoAjACMAI4AiACQAJEAkgCQAJIAkwCUAJUAlgCUAJYAlwCYAJkAmgCYAJoAmwCcAJ0AngCcAJ4AnwCgAKEAogCgAKIAowCkAKUApgCkAKYApwCoAKkAqgCqAKsArACsAK0ArgCuAK8AqACoAKoArACsAK4AqACwALEAsgCwALIAswC0ALUAtgC0ALYAtwC4ALkAugC6ALsAvAC8AL0AvgC+AL8AuAC4ALoAvAC8AL4AuAAAAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAYABkAGgAYABoAGwAcAB0AHgAcAB4AHwAgACEAIgAgACIAIwAkACUAJgAkACYAJwAoACkAKgAoACoAKwAsAC0ALgAsAC4ALwAwADEAMgAwADIAMwA0ADUANgA0ADYANwA4ADkAOgA4ADoAOwA8AD0APgA8AD4APwBAAEEAQgBAAEIAQwBEAEUARgBEAEYARwBIAEkASgBIAEoASwBMAE0ATgBMAE4ATwBQAFEAUgBQAFIAUwBUAFUAVgBUAFYAVwBYAFkAWgBYAFoAWwBcAF0AXgBcAF4AXwAYAAAAAwAYAAMAGQAfAAkACAAfAAgAHAAEAAwADwAEAA8ABQALABUAFAALABQACAAQACQAJwAQACcAEQAXAC0ALAAXACwAFAAoACAAIwAoACMAKQAvAB0AHAAvABwALABIABgAGwBIABsASQBPACEAIABPACAATAAkAFQAVwAkAFcAJQArAF0AXAArAFwAKABYAFAAUwBYAFMAWQBfAE0ATABfAEwAXAAwAEgASwAwAEsAMQA3AFEAUAA3AFAANABUADwAPwBUAD8AVQBbAEUARABbAEQAWABAADgAOwBAADsAQQBHADUANABHADQARAAAADAAMwAAADMAAQAHADkAOAAHADgABAA8ABAAEwA8ABMAPQBDAA0ADABDAAwAQAAYAEgAMAAYADAAAAAIABQALAAIACwAHAA4AEAADAA4AAwABABUACQAEABUABAAPAAgACgAXAAgAFwATABQAFgARABQAEQANABgAGEAYgBgAGIAYwBkAGUAZgBkAGYAZwBoAGkAagBoAGoAawBsAG0AbgBsAG4AbwBwAHEAcgBwAHIAcwB0AHUAdgB0AHYAdwB4AHkAegB4AHoAewB8AH0AfgB8AH4AfwCAAIEAggCAAIIAgwCEAIUAhgCEAIYAhwCIAIkAigCIAIoAiwCMAI0AjgCMAI4AjwCQAJEAkgCQAJIAkwCUAJUAlgCUAJYAlwCYAJkAmgCYAJoAmwCcAJ0AngCcAJ4AnwCgAKEAogCgAKIAowCkAKUApgCkAKYApwCoAKkAqgCoAKoAqwCsAK0ArgCsAK4ArwCwALEAsgCwALIAswC0ALUAtgC0ALYAtwC4ALkAugC4ALoAuwC8AL0AvgC8AL4AvwDAAMEAwgDAAMIAwwDEAMUAxgDEAMYAxwDIAMkAygDIAMoAywDMAM0AzgDMAM4AzwDQANEA0gDQANIA0wDUANUA1gDUANYA1wDYANkA2gDYANoA2wDcAN0A3gDcAN4A3wDgAOEA4gDgAOIA4wDkAOUA5gDkAOYA5wDoAOkA6gDoAOoA6wDsAO0A7gDsAO4A7wDwAPEA8gDwAPIA8wD0APUA9gD0APYA9wD4APkA+gD4APoA+wD8AP0A/gD8AP4A/wAAAQEBAgEAAQIBAwEEAQUBBgEEAQYBBwEIAQkBCgEIAQoBCwEMAQ0BDgEMAQ4BDwEQAREBEgEQARIBEwEUARUBFgEUARYBFwEYARkBGgEYARoBGwEcAR0BHgEcAR4BHwHYAMAAwwDYAMMA2QDfAMkAyADfAMgA3ADEAMwAzwDEAM8AxQDLANUA1ADLANQAyADQAOQA5wDQAOcA0QDXAO0A7ADXAOwA1ADoAOAA4wDoAOMA6QDvAN0A3ADvANwA7AAIAdgA2wAIAdsACQEPAeEA4AAPAeAADAHkABQBFwHkABcB5QDrAB0BHAHrABwB6AAYARABEwEYARMBGQEfAQ0BDAEfAQwBHAHwAAgBCwHwAAsB8QD3ABEBEAH3ABAB9AAUAfwA/wAUAf8AFQEbAQUBBAEbAQQBGAEAAfgA+wAAAfsAAQEHAfUA9AAHAfQABAHAAPAA8wDAAPMAwQDHAPkA+ADHAPgAxAD8ANAA0wD8ANMA/QADAc0AzAADAcwAAAHYAAgB8ADYAPAAwADIANQA7ADIAOwA3AD4AAABzAD4AMwAxAAUAeQA0AAUAdAA/ADgAOgAHAHgABwBDAEQARgBBAEQAQQB9AAgASEBIgEgASIBIwEkASUBJgEkASYBJwEoASkBKgEoASoBKwEsAS0BLgEsAS4BLwEwATEBMgEwATIBMwE0ATUBNgE0ATYBNwE4ATkBOgE4AToBOwE8AT0BPgE8AT4BPwFAAUEBQgFAAUIBQwFEAUUBRgFEAUYBRwFIAUkBSgFIAUoBSwFMAU0BTgFMAU4BTwFQAVEBUgFQAVIBUwFUAVUBVgFUAVYBVwFYAVkBWgFYAVoBWwFcAV0BXgFcAV4BXwFgAWEBYgFgAWIBYwFkAWUBZgFkAWYBZwFoAWkBagFoAWoBawFsAW0BbgFsAW4BbwFwAXEBcgFwAXIBcwF0AXUBdgF0AXYBdwF4AXkBegF4AXoBewF8AX0BfgF8AX4BfwE4ASABIwE4ASMBOQE/ASkBKAE/ASgBPAEkASwBLwEkAS8BJQErATUBNAErATQBKAEwAUQBRwEwAUcBMQE3AU0BTAE3AUwBNAFIAUABQwFIAUMBSQFPAT0BPAFPATwBTAFoATgBOwFoATsBaQFvAUEBQAFvAUABbAFEAXQBdwFEAXcBRQFLAX0BfAFLAXwBSAF4AXABcwF4AXMBeQF/AW0BbAF/AWwBfAFQAWgBawFQAWsBUQFXAXEBcAFXAXABVAF0AVwBXwF0AV8BdQF7AWUBZAF7AWQBeAFgAVgBWwFgAVsBYQFnAVUBVAFnAVQBZAEgAVABUwEgAVMBIQEnAVkBWAEnAVgBJAFcATABMwFcATMBXQFjAS0BLAFjASwBYAE4AWgBUAE4AVABIAEoATQBTAEoAUwBPAFYAWABLAFYASwBJAF0AUQBMAF0ATABXAFAAUgBfAFAAXwBbAFwAXgBZAFwAWQBVAGAAYEBggGAAYIBgwGEAYUBhgGEAYYBhwGIAYkBigGIAYoBiwGMAY0BjgGMAY4BjwGQAZEBkgGQAZIBkwGUAZUBlgGUAZYBlwGYAZkBmgGYAZoBmwGcAZ0BngGcAZ4BnwGgAaEBogGgAaIBowGkAaUBpgGkAaYBpwGoAakBqgGoAaoBqwGsAa0BrgGsAa4BrwGwAbEBsgGwAbIBswG0AbUBtgG0AbYBtwG4AbkBugG4AboBuwG8Ab0BvgG8Ab4BvwHAAcEBwgHAAcIBwwHEAcUBxgHEAcYBxwHIAckBygHIAcoBywHMAc0BzgHMAc4BzwHQAdEB0gHQAdIB0wHUAdUB1gHUAdYB1wHYAdkB2gHYAdoB2wHcAd0B3gHcAd4B3wGYAYABgwGYAYMBmQGfAYkBiAGfAYgBnAGEAYwBjwGEAY8BhQGLAZUBlAGLAZQBiAGQAaQBpwGQAacBkQGXAa0BrAGXAawBlAGoAaABowGoAaMBqQGvAZ0BnAGvAZwBrAHIAZgBmwHIAZsByQHPAaEBoAHPAaABzAGkAdQB1wGkAdcBpQGrAd0B3AGrAdwBqAHYAdAB0wHYAdMB2QHfAc0BzAHfAcwB3AGwAcgBywGwAcsBsQG3AdEB0AG3AdABtAHUAbwBvwHUAb8B1QHbAcUBxAHbAcQB2AHAAbgBuwHAAbsBwQHHAbUBtAHHAbQBxAGAAbABswGAAbMBgQGHAbkBuAGHAbgBhAG8AZABkwG8AZMBvQHDAY0BjAHDAYwBwAGYAcgBsAGYAbABgAGIAZQBrAGIAawBnAG4AcABjAG4AYwBhAHUAaQBkAHUAZABvAGgAagB3AGgAdwBzAHQAdgBxAHQAcQBtAHgAeEB4gHgAeIB4wHkAeUB5gHkAeYB5wHoAekB6gHoAeoB6wHsAe0B7gHsAe4B7wHwAfEB8gHwAfIB8wH0AfUB9gH0AfYB9wH4AfkB+gH4AfoB+wH8Af0B/gH8Af4B/wEAAgECAgICAgMCBAIEAgUCBgIGAgcCCAIIAgkCAAIAAgICBAIEAgYCCAIEAggCAAIKAgsCDAIKAgwCDQIOAg8CEAIOAhACEQISAhMCFAIUAhUCFgIWAhcCGAIYAhkCGgIaAhsCEgISAhQCFgIWAhgCGgIWAhoCEgIcAh0CHgIcAh4CHwIfAh4CIAIfAiACIQIhAiACIgIhAiICIwIjAiICJAIjAiQCJQIlAiQCJgIlAiYCJwInAiYCKAInAigCKQIpAigCKgIpAioCKwIrAioCLAIrAiwCLQItAiwCLgItAi4CLwIvAi4CMAIvAjACMQIxAjACMgIxAjICMwIzAjICNAIzAjQCNQI1AjQCNgI1AjYCNwI3AjYCOAI3AjgCOQI5AjgCOgI5AjoCOwI7AjoCPAI7AjwCPQI9AjwCPgI9Aj4CPwI/Aj4CQAI/AkACQQJBAkACQgJBAkICQwJDAkICRAJDAkQCRQJFAkQCRgJFAkYCRwJHAkYCSAJHAkgCSQJKAksCTAJMAk0CTgJOAk8CUAJQAlECUgJSAlMCVAJUAlUCVgJWAlcCWAJYAlkCWgJaAlsCXAJcAl0CXgJeAl8CYAJgAmECSgJKAkwCTgJOAlACUgJSAlQCVgJWAlgCWgJaAlwCXgJeAmACSgJKAk4CUgJSAlYCWgJaAl4CSgJSAloCSgJJAkgCYgJJAmICYwJjAmICHQJjAh0CHAJkAmUCZgJmAmcCaAJoAmkCagJqAmsCbAJsAm0CbgJuAm8CcAJwAnECcgJyAnMCdAJ0AnUCdgJ2AncCeAJ4AnkCegJ6AnsCZAJkAmYCaAJoAmoCbAJsAm4CcAJwAnICdAJ0AnYCeAJ4AnoCZAJkAmgCbAJsAnACdAJ0AngCZAJsAnQCZAJ8An0CfgJ8An4CfwKAAoECggKAAoICgwKEAoUChgKEAoYChwKIAokCigKIAooCiwKMAo0CjgKMAo4CjwKQApECkgKQApICkwKUApUClgKUApYClwKYApkCmgKYApoCmwKcAp0CngKcAp4CnwKgAqECogKgAqICowKkAqUCpgKkAqYCpwKoAqkCqgKoAqoCqwKsAq0CrgKsAq4CrwKwArECsgKwArICswK0ArUCtgK0ArYCtwK4ArkCugK4AroCuwK8Ar0CvgK8Ar4CvwLAAsECwgLAAsICwwLEAsUCxgLEAsYCxwLIAskCygLIAsoCywLMAs0CzgLMAs4CzwLQAtEC0gLQAtIC0wLUAtUC1gLUAtYC1wLYAtkC2gLYAtoC2wKUAnwCfwKUAn8ClQKbAoUChAKbAoQCmAKAAogCiwKAAosCgQKHApECkAKHApAChAKMAqACowKMAqMCjQKTAqkCqAKTAqgCkAKkApwCnwKkAp8CpQKrApkCmAKrApgCqALEApQClwLEApcCxQLLAp0CnALLApwCyAKgAtAC0wKgAtMCoQKnAtkC2AKnAtgCpALUAswCzwLUAs8C1QLbAskCyALbAsgC2AKsAsQCxwKsAscCrQKzAs0CzAKzAswCsALQArgCuwLQArsC0QLXAsECwALXAsAC1AK8ArQCtwK8ArcCvQLDArECsALDArACwAJ8AqwCrwJ8Aq8CfQKDArUCtAKDArQCgAK4AowCjwK4Ao8CuQK/AokCiAK/AogCvAKUAsQCrAKUAqwCfAKEApACqAKEAqgCmAK0ArwCiAK0AogCgALQAqACjALQAowCuAKcAqQC2AKcAtgCyALMAtQCwALMAsACsALcAt0C3gLcAt4C3wLgAuEC4gLgAuIC4wLkAuUC5gLkAuYC5wLoAukC6gLoAuoC6wLsAu0C7gLsAu4C7wLwAvEC8gLwAvIC8wL0AvUC9gL0AvYC9wL4AvkC+gL4AvoC+wL8Av0C/gL+Av8CAAMAAwEDAgMCAwMDBAMEAwUD/AL8Av4CAAMAAwIDBAMAAwQD/AIGAwcDCAMGAwgDCQMKAwsDDAMKAwwDDQMOAw8DEAMQAxEDEgMSAxMDFAMUAxUDFgMWAxcDDgMOAxADEgMSAxQDFgMSAxYDDgMYAxkDGgMYAxoDGwMbAxoDHAMbAxwDHQMdAxwDHgMdAx4DHwMfAx4DIAMfAyADIQMhAyADIgMhAyIDIwMjAyIDJAMjAyQDJQMlAyQDJgMlAyYDJwMnAyYDKAMnAygDKQMpAygDKgMpAyoDKwMrAyoDLAMrAywDLQMtAywDLgMtAy4DLwMvAy4DMAMvAzADMQMxAzADMgMxAzIDMwMzAzIDNAMzAzQDNQM1AzQDNgM1AzYDNwM3AzYDOAM3AzgDOQM5AzgDOgM5AzoDOwM7AzoDPAM7AzwDPQM9AzwDPgM9Az4DPwM/Az4DQAM/A0ADQQNBA0ADQgNBA0IDQwNDA0IDRANDA0QDRQNGA0cDSANIA0kDSgNKA0sDTANMA00DTgNOA08DUANQA1EDUgNSA1MDVANUA1UDVgNWA1cDWANYA1kDWgNaA1sDXANcA10DRgNGA0gDSgNKA0wDTgNOA1ADUgNSA1QDVgNWA1gDWgNaA1wDRgNGA0oDTgNOA1IDVgNWA1oDRgNOA1YDRgNFA0QDXgNFA14DXwNfA14DGQNfAxkDGANgA2EDYgNiA2MDZANkA2UDZgNmA2cDaANoA2kDagNqA2sDbANsA20DbgNuA28DcANwA3EDcgNyA3MDdAN0A3UDdgN2A3cDYANgA2IDZANkA2YDaANoA2oDbANsA24DcANwA3IDdAN0A3YDYANgA2QDaANoA2wDcANwA3QDYANoA3ADYAN4A3kDegN4A3oDewN8A30DfgN8A34DfwOAA4EDggOAA4IDgwOEA4UDhgOEA4YDhwOIA4kDigOIA4oDiwOMA40DjgOMA44DjwOQA5EDkgOQA5IDkwOUA5UDlgOUA5YDlwOYA5kDmgOYA5oDmwOcA50DngOcA54DnwOgA6EDogOgA6IDowOkA6UDpgOkA6YDpwOoA6kDqgOoA6oDqwOsA60DrgOsA64DrwOwA7EDsgOwA7IDswO0A7UDtgO0A7YDtwO4A7kDugO4A7oDuwO8A70DvgO8A74DvwPAA8EDwgPAA8IDwwPEA8UDxgPEA8YDxwPIA8kDygPIA8oDywPMA80DzgPMA84DzwPQA9ED0gPQA9ID0wPUA9UD1gPUA9YD1wOQA3gDewOQA3sDkQOXA4EDgAOXA4ADlAN8A4QDhwN8A4cDfQODA40DjAODA4wDgAOIA5wDnwOIA58DiQOPA6UDpAOPA6QDjAOgA5gDmwOgA5sDoQOnA5UDlAOnA5QDpAPAA5ADkwPAA5MDwQPHA5kDmAPHA5gDxAOcA8wDzwOcA88DnQOjA9UD1AOjA9QDoAPQA8gDywPQA8sD0QPXA8UDxAPXA8QD1AOoA8ADwwOoA8MDqQOvA8kDyAOvA8gDrAPMA7QDtwPMA7cDzQPTA70DvAPTA7wD0AO4A7ADswO4A7MDuQO/A60DrAO/A6wDvAN4A6gDqwN4A6sDeQN/A7EDsAN/A7ADfAO0A4gDiwO0A4sDtQO7A4UDhAO7A4QDuAOQA8ADqAOQA6gDeAOAA4wDpAOAA6QDlAOwA7gDhAOwA4QDfAPMA5wDiAPMA4gDtAOYA6AD1AOYA9QDxAPIA9ADvAPIA7wDrAPYA9kD2gPYA9oD2wPcA90D3gPcA94D3wPgA+ED4gPgA+ID4wPkA+UD5gPkA+YD5wPoA+kD6gPoA+oD6wPsA+0D7gPsA+4D7wPwA/ED8gPwA/ID8wP0A/UD9gP0A/YD9wP4A/kD+gP6A/sD/AP8A/0D/gP+A/8DAAQABAEE+AP4A/oD/AP8A/4DAAT8AwAE+AMCBAMEBAQCBAQEBQQGBAcECAQGBAgECQQKBAsEDAQMBA0EDgQOBA8EEAQQBBEEEgQSBBMECgQKBAwEDgQOBBAEEgQOBBIECgQUBBUEFgQUBBYEFwQXBBYEGAQXBBgEGQQZBBgEGgQZBBoEGwQbBBoEHAQbBBwEHQQdBBwEHgQdBB4EHwQfBB4EIAQfBCAEIQQhBCAEIgQhBCIEIwQjBCIEJAQjBCQEJQQlBCQEJgQlBCYEJwQnBCYEKAQnBCgEKQQpBCgEKgQpBCoEKwQrBCoELAQrBCwELQQtBCwELgQtBC4ELwQvBC4EMAQvBDAEMQQxBDAEMgQxBDIEMwQzBDIENAQzBDQENQQ1BDQENgQ1BDYENwQ3BDYEOAQ3BDgEOQQ5BDgEOgQ5BDoEOwQ7BDoEPAQ7BDwEPQQ9BDwEPgQ9BD4EPwQ/BD4EQAQ/BEAEQQRCBEMERAREBEUERgRGBEcESARIBEkESgRKBEsETARMBE0ETgROBE8EUARQBFEEUgRSBFMEVARUBFUEVgRWBFcEWARYBFkEQgRCBEQERgRGBEgESgRKBEwETgROBFAEUgRSBFQEVgRWBFgEQgRCBEYESgRKBE4EUgRSBFYEQgRKBFIEQgRBBEAEWgRBBFoEWwRbBFoEFQRbBBUEFARcBF0EXgReBF8EYARgBGEEYgRiBGMEZARkBGUEZgRmBGcEaARoBGkEagRqBGsEbARsBG0EbgRuBG8EcARwBHEEcgRyBHMEXARcBF4EYARgBGIEZARkBGYEaARoBGoEbARsBG4EcARwBHIEXARcBGAEZARkBGgEbARsBHAEXARkBGwEXAR0BHUEdgR0BHYEdwR4BHkEegR4BHoEewR8BH0EfgR8BH4EfwSABIEEggSABIIEgwSEBIUEhgSEBIYEhwSIBIkEigSIBIoEiwSMBI0EjgSMBI4EjwSQBJEEkgSQBJIEkwSUBJUElgSUBJYElwSYBJkEmgSYBJoEmwScBJ0EngScBJ4EnwSgBKEEogSgBKIEowSkBKUEpgSkBKYEpwSoBKkEqgSoBKoEqwSsBK0ErgSsBK4ErwSwBLEEsgSwBLIEswS0BLUEtgS0BLYEtwS4BLkEugS4BLoEuwS8BL0EvgS8BL4EvwTABMEEwgTABMIEwwTEBMUExgTEBMYExwTIBMkEygTIBMoEywTMBM0EzgTMBM4EzwTQBNEE0gTQBNIE0wSMBHQEdwSMBHcEjQSTBH0EfASTBHwEkAR4BIAEgwR4BIMEeQR/BIkEiAR/BIgEfASEBJgEmwSEBJsEhQSLBKEEoASLBKAEiAScBJQElwScBJcEnQSjBJEEkASjBJAEoAS8BIwEjwS8BI8EvQTDBJUElATDBJQEwASYBMgEywSYBMsEmQSfBNEE0ASfBNAEnATMBMQExwTMBMcEzQTTBMEEwATTBMAE0ASkBLwEvwSkBL8EpQSrBMUExASrBMQEqATIBLAEswTIBLMEyQTPBLkEuATPBLgEzAS0BKwErwS0BK8EtQS7BKkEqAS7BKgEuAR0BKQEpwR0BKcEdQR7BK0ErAR7BKwEeASwBIQEhwSwBIcEsQS3BIEEgAS3BIAEtASMBLwEpASMBKQEdAR8BIgEoAR8BKAEkASsBLQEgASsBIAEeATIBJgEhATIBIQEsASUBJwE0ASUBNAEwATEBMwEuATEBLgEqATUBNUE1gTUBNYE1wTYBNkE2gTYBNoE2wTcBN0E3gTcBN4E3wTgBOEE4gTgBOIE4wTkBOUE5gTkBOYE5wToBOkE6gToBOoE6wTsBO0E7gTsBO4E7wTwBPEE8gTwBPIE8wT0BPUE9gT2BPcE+AT4BPkE+gT6BPsE/AT8BP0E9AT0BPYE+AT4BPoE/AT4BPwE9AT+BP8EAAX+BAAFAQUCBQMFBAUCBQQFBQUGBQcFCAUIBQkFCgUKBQsFDAUMBQ0FDgUOBQ8FBgUGBQgFCgUKBQwFDgUKBQ4FBgUQBREFEgUQBRIFEwUTBRIFFAUTBRQFFQUVBRQFFgUVBRYFFwUXBRYFGAUXBRgFGQUZBRgFGgUZBRoFGwUbBRoFHAUbBRwFHQUdBRwFHgUdBR4FHwUfBR4FIAUfBSAFIQUhBSAFIgUhBSIFIwUjBSIFJAUjBSQFJQUlBSQFJgUlBSYFJwUnBSYFKAUnBSgFKQUpBSgFKgUpBSoFKwUrBSoFLAUrBSwFLQUtBSwFLgUtBS4FLwUvBS4FMAUvBTAFMQUxBTAFMgUxBTIFMwUzBTIFNAUzBTQFNQU1BTQFNgU1BTYFNwU3BTYFOAU3BTgFOQU5BTgFOgU5BToFOwU7BToFPAU7BTwFPQU+BT8FQAVABUEFQgVCBUMFRAVEBUUFRgVGBUcFSAVIBUkFSgVKBUsFTAVMBU0FTgVOBU8FUAVQBVEFUgVSBVMFVAVUBVUFPgU+BUAFQgVCBUQFRgVGBUgFSgVKBUwFTgVOBVAFUgVSBVQFPgU+BUIFRgVGBUoFTgVOBVIFPgVGBU4FPgU9BTwFVgU9BVYFVwVXBVYFEQVXBREFEAVYBVkFWgVaBVsFXAVcBV0FXgVeBV8FYAVgBWEFYgViBWMFZAVkBWUFZgVmBWcFaAVoBWkFagVqBWsFbAVsBW0FbgVuBW8FWAVYBVoFXAVcBV4FYAVgBWIFZAVkBWYFaAVoBWoFbAVsBW4FWAVYBVwFYAVgBWQFaAVoBWwFWAVgBWgFWAVwBXEFcgVwBXIFcwVzBXIFdAVzBXQFdQV1BXQFdgV1BXYFdwV3BXYFeAV3BXgFeQV5BXgFegV5BXoFewV7BXoFfAV7BXwFfQV9BXwFfgV9BX4FfwV/BX4FgAV/BYAFgQWBBYAFggWBBYIFgwWDBYIFhAWDBYQFhQWGBYcFiAWIBYkFigWKBYsFjAWMBY0FjgWOBY8FkAWQBZEFhgWGBYgFigWKBYwFjgWOBZAFhgWKBY4FhgWFBYQFkgWFBZIFkwWTBZIFcQWTBXEFcAWUBZUFlgWWBZcFmAWYBZkFmgWaBZsFnAWcBZ0FngWeBZ8FlAWUBZYFmAWYBZoFnAWcBZ4FlAWYBZwFlAWgBaEFogWgBaIFowWkBaUFpgWkBaYFpwWoBakFqgWoBaoFqwWsBa0FrgWsBa4FrwWwBbEFsgWwBbIFswW0BbUFtgW0BbYFtwW4BbkFugW4BboFuwW8Bb0FvgW8Bb4FvwXABcEFwgXCBcMFxAXEBcUFxgXGBccFyAXIBckFwAXABcIFxAXEBcYFyAXEBcgFwAXKBcsFzAXKBcwFzQXOBc8F0AXOBdAF0QXSBdMF1AXUBdUF1gXWBdcF2AXYBdkF2gXaBdsF0gXSBdQF1gXWBdgF2gXWBdoF0gXcBd0F3gXcBd4F3wXgBeEF4gXgBeIF4wXkBeUF5gXkBeYF5wXoBekF6gXoBeoF6wXsBe0F7gXsBe4F7wXwBfEF8gXwBfIF8wX0BfUF9gX0BfYF9wX4BfkF+gX4BfoF+wX8Bf0F/gX+Bf8FAAYABgEGAgYCBgMGBAYEBgUG/AX8Bf4FAAYABgIGBAYABgQG/AUGBgcGCAYGBggGCQYKBgsGDAYKBgwGDQYOBg8GEAYQBhEGEgYSBhMGFAYUBhUGFgYWBhcGDgYOBhAGEgYSBhQGFgYSBhYGDgYYBhkGGgYYBhoGGwYbBhoGHAYbBhwGHQYdBhwGHgYdBh4GHwYfBh4GIAYfBiAGIQYhBiAGIgYhBiIGIwYjBiIGJAYjBiQGJQYlBiQGJgYlBiYGJwYnBiYGKAYnBigGKQYpBigGKgYpBioGKwYrBioGLAYrBiwGLQYuBi8GMAYwBjEGMgYyBjMGNAY0BjUGNgY2BjcGOAY4BjkGLgYuBjAGMgYyBjQGNgY2BjgGLgYyBjYGLgYtBiwGOgYtBjoGOwY7BjoGGQY7BhkGGAY8Bj0GPgY+Bj8GQAZABkEGQgZCBkMGRAZEBkUGRgZGBkcGPAY8Bj4GQAZABkIGRAZEBkYGPAZABkQGPAZIBkkGSgZIBkoGSwZMBk0GTgZMBk4GTwZQBlEGUgZQBlIGUwZUBlUGVgZUBlYGVwZYBlkGWgZYBloGWwZcBl0GXgZcBl4GXwZgBmEGYgZgBmIGYwZkBmUGZgZkBmYGZwZoBmkGagZqBmsGbAZsBm0GbgZuBm8GcAZwBnEGaAZoBmoGbAZsBm4GcAZsBnAGaAZyBnMGdAZyBnQGdQZ2BncGeAZ2BngGeQZ6BnsGfAZ8Bn0GfgZ+Bn8GgAaABoEGggaCBoMGegZ6BnwGfgZ+BoAGggZ+BoIGegaEBoUGhgaEBoYGhwaIBokGigaIBooGiwaMBo0GjgaMBo4GjwaQBpEGkgaQBpIGkwaUBpUGlgaUBpYGlwaYBpkGmgaYBpoGmwacBp0GngacBp4GnwagBqEGogagBqIGowakBqUGpgamBqcGqAaoBqkGqgaqBqsGrAasBq0GpAakBqYGqAaoBqoGrAaoBqwGpAauBq8GsAauBrAGsQayBrMGtAayBrQGtQa2BrcGuAa4BrkGuga6BrsGvAa8Br0Gvga+Br8Gtga2BrgGuga6BrwGvga6Br4GtgYAAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAYABkAGgAYABoAGwAcAB0AHgAcAB4AHwAgACEAIgAgACIAIwAkACUAJgAkACYAJwAoACkAKgAoACoAKwAsAC0ALgAsAC4ALwAwADEAMgAwADIAMwA0ADUANgA0ADYANwA4ADkAOgA4ADoAOwA8AD0APgA8AD4APwBAAEEAQgBAAEIAQwBEAEUARgBEAEYARwBIAEkASgBIAEoASwBMAE0ATgBMAE4ATwBQAFEAUgBQAFIAUwBUAFUAVgBUAFYAVwBYAFkAWgBYAFoAWwBcAF0AXgBcAF4AXwAYAAAAAwAYAAMAGQAfAAkACAAfAAgAHAAEAAwADwAEAA8ABQALABUAFAALABQACAAQACQAJwAQACcAEQAXAC0ALAAXACwAFAAoACAAIwAoACMAKQAvAB0AHAAvABwALABIABgAGwBIABsASQBPACEAIABPACAATAAkAFQAVwAkAFcAJQArAF0AXAArAFwAKABYAFAAUwBYAFMAWQBfAE0ATABfAEwAXAAwAEgASwAwAEsAMQA3AFEAUAA3AFAANABUADwAPwBUAD8AVQBbAEUARABbAEQAWABAADgAOwBAADsAQQBHADUANABHADQARAAAADAAMwAAADMAAQAHADkAOAAHADgABAA8ABAAEwA8ABMAPQBDAA0ADABDAAwAQAAYAEgAMAAYADAAAAAIABQALAAIACwAHAA4AEAADAA4AAwABABUACQAEABUABAAPAAgACgAXAAgAFwATABQAFgARABQAEQANABgAGEAYgBgAGIAYwBkAGUAZgBkAGYAZwBoAGkAagBoAGoAawBsAG0AbgBsAG4AbwBwAHEAcgBwAHIAcwB0AHUAdgB0AHYAdwB4AHkAegB4AHoAewB8AH0AfgB8AH4AfwCAAIEAggCAAIIAgwCEAIUAhgCEAIYAhwCIAIkAigCIAIoAiwCMAI0AjgCMAI4AjwCQAJEAkgCQAJIAkwCUAJUAlgCUAJYAlwCYAJkAmgCYAJoAmwCcAJ0AngCcAJ4AnwCgAKEAogCgAKIAowCkAKUApgCkAKYApwCoAKkAqgCoAKoAqwCsAK0ArgCsAK4ArwCwALEAsgCwALIAswC0ALUAtgC0ALYAtwC4ALkAugC4ALoAuwC8AL0AvgC8AL4AvwB4AGAAYwB4AGMAeQB/AGkAaAB/AGgAfABkAGwAbwBkAG8AZQBrAHUAdABrAHQAaABwAIQAhwBwAIcAcQB3AI0AjAB3AIwAdACIAIAAgwCIAIMAiQCPAH0AfACPAHwAjACoAHgAewCoAHsAqQCvAIEAgACvAIAArACEALQAtwCEALcAhQCLAL0AvACLALwAiAC4ALAAswC4ALMAuQC/AK0ArAC/AKwAvACQAKgAqwCQAKsAkQCXALEAsACXALAAlAC0AJwAnwC0AJ8AtQC7AKUApAC7AKQAuACgAJgAmwCgAJsAoQCnAJUAlACnAJQApABgAJAAkwBgAJMAYQBnAJkAmABnAJgAZACcAHAAcwCcAHMAnQCjAG0AbACjAGwAoAB4AKgAkAB4AJAAYABoAHQAjABoAIwAfACYAKAAbACYAGwAZAC0AIQAcAC0AHAAnACAAIgAvACAALwArACwALgApACwAKQAlADAAMEAwgDAAMIAwwDEAMUAxgDEAMYAxwDIAMkAygDIAMoAywDMAM0AzgDMAM4AzwDQANEA0gDQANIA0wDUANUA1gDUANYA1wDYANkA2gDYANoA2wDcAN0A3gDcAN4A3wDgAOEA4gDgAOIA4wDkAOUA5gDkAOYA5wDoAOkA6gDoAOoA6wDsAO0A7gDsAO4A7wDwAPEA8gDwAPIA8wD0APUA9gD0APYA9wD4APkA+gD4APoA+wD8AP0A/gD8AP4A/wAAAQEBAgEAAQIBAwEEAQUBBgEEAQYBBwEIAQkBCgEIAQoBCwEMAQ0BDgEMAQ4BDwEQAREBEgEQARIBEwEUARUBFgEUARYBFwEYARkBGgEYARoBGwEcAR0BHgEcAR4BHwHYAMAAwwDYAMMA2QDfAMkAyADfAMgA3ADEAMwAzwDEAM8AxQDLANUA1ADLANQAyADQAOQA5wDQAOcA0QDXAO0A7ADXAOwA1ADoAOAA4wDoAOMA6QDvAN0A3ADvANwA7AAIAdgA2wAIAdsACQEPAeEA4AAPAeAADAHkABQBFwHkABcB5QDrAB0BHAHrABwB6AAYARABEwEYARMBGQEfAQ0BDAEfAQwBHAHwAAgBCwHwAAsB8QD3ABEBEAH3ABAB9AAUAfwA/wAUAf8AFQEbAQUBBAEbAQQBGAEAAfgA+wAAAfsAAQEHAfUA9AAHAfQABAHAAPAA8wDAAPMAwQDHAPkA+ADHAPgAxAD8ANAA0wD8ANMA/QADAc0AzAADAcwAAAHYAAgB8ADYAPAAwADIANQA7ADIAOwA3AD4AAABzAD4AMwAxAAUAeQA0AAUAdAA/ADgAOgAHAHgABwBDAEQARgBBAEQAQQB9AAAAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAJABgAGQAJABkACgAaABsAHAAaABwAHQAeAAAAAwAeAAMAHwAFACAAIQAFACEABgAiACMAJAAiACQAJQAmAAwADwAmAA8AJwARACgAKQARACkAEgAqABQAFwAqABcAKwAYACwALQAYAC0AGQAbAC4ALwAbAC8AHAAwAB4AHwAwAB8AMQAgADIAMwAgADMAIQA0ACIAJQA0ACUANQA2ACYAJwA2ACcANwAoADgAOQAoADkAKQA6ACoAKwA6ACsAOwAsADwAPQAsAD0ALQAuAD4APwAuAD8ALwBAADAAMQBAADEAQQAyAEIAQwAyAEMAMwBEADQANQBEADUARQBGADYANwBGADcARwA4AEgASQA4AEkAOQBKADoAOwBKADsASwA8AEwATQA8AE0APQA+AE4ATwA+AE8APwBQAEAAQQBQAEEAUQBCAFIAUwBCAFMAQwBUAEQARQBUAEUAVQBWAEYARwBWAEcAVwBIAFgAWQBIAFkASQBaAEoASwBaAEsAWwBMAAQABwBMAAcATQBOAFwAXQBOAF0ATwANAFAAUQANAFEADgBSAF4AXwBSAF8AUwAVAFQAVQAVAFUAFgBgAFYAVwBgAFcAYQBiAFoAWwBiAFsAYwAjAGQAZQAjAGUAJABYABoAHQBYAB0AWQBmABAAEwBmABMAZwBkAGgAaQBkAGkAZQABAGoAawABAGsAAgBsAAgACwBsAAsAbQBuAGYAZwBuAGcAbwBoAHAAcQBoAHEAaQBqAHIAcwBqAHMAawB0AGwAbQB0AG0AdQB2AG4AbwB2AG8AdwBwAHgAeQBwAHkAcQByAHoAewByAHsAcwB8AHQAdQB8AHUAfQB+AHYAdwB+AHcAfwB4AIAAgQB4AIEAeQB6AIIAgwB6AIMAewCEAHwAfQCEAH0AhQCGAH4AfwCGAH8AhwCAAIgAiQCAAIkAgQCCAIoAiwCCAIsAgwCMAIQAhQCMAIUAjQCOAIYAhwCOAIcAjwCIAJAAkQCIAJEAiQCKAJIAkwCKAJMAiwCUAIwAjQCUAI0AlQCWAI4AjwCWAI8AlwCQAJgAmQCQAJkAkQCSAJoAmwCSAJsAkwCcAJQAlQCcAJUAnQCeAJYAlwCeAJcAnwCYAKAAoQCYAKEAmQCaAKIAowCaAKMAmwCkAJwAnQCkAJ0ApQCmAJ4AnwCmAJ8ApwCgAKgAqQCgAKkAoQCiAKoAqwCiAKsAowCsAKQApQCsAKUArQCuAKYApwCuAKcArwCoALAAsQCoALEAqQCqALIAswCqALMAqwC0AKwArQC0AK0AtQC2AK4ArwC2AK8AtwCwALgAuQCwALkAsQCyALoAuwCyALsAswC8ALQAtQC8ALUAvQC+ALYAtwC+ALcAvwC4AGIAYwC4AGMAuQC6AGAAYQC6AGEAuwBeALwAvQBeAL0AXwBcAL4AvwBcAL8AXQC7AGEAVwBXAEcANwA3ACcADwAPAA4AUQBRAEEAMQAxAB8AAwADAAIAawBrAHMAewB7AIMAiwCLAJMAmwCbAKMAqwCrALMAuwC7AFcANwA3AA8AUQBRADEAAwADAGsAewB7AIsAmwCbAKsAuwC7ADcAUQBRAAMAewB7AJsAuwBRAHsAuwBiAF4AUgBiAFIAWgC4ALwAXgC4AF4AYgA/AE8AXQBdAL8AtwC3AK8ApwCnAJ8AlwCXAI8AhwCHAH8AdwB3AG8AZwBnABMAEgASACkAOQA5AEkAWQBZAB0AHAAcAC8APwA/AF0AtwC3AKcAlwCXAIcAdwB3AGcAEgASADkAWQBZABwAPwA/ALcAlwCXAHcAEgASAFkAPwCXABIAPwBaAFIAQgBaAEIASgBKAEIAMgBKADIAOgA6ADIAIAA6ACAAKgAqACAABQAqAAUAFAAUAAUABAAUAAQAFQAVAAQATAAVAEwAVABUAEwAPABUADwARABEADwALABEACwANAA0ACwAGAA0ABgAIgAiABgACQAiAAkAIwAjAAkACAAjAAgAZABkAAgAbABkAGwAaABoAGwAdABoAHQAcABwAHQAfABwAHwAeAB4AHwAhAB4AIQAgACAAIQAjACAAIwAiACIAIwAlACIAJQAkACQAJQAnACQAJwAmACYAJwApACYAKQAoACgAKQArACgAKwAqACoAKwAtACoALQAsACwALQAvACwALwAuAAAAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAYABkAGgAYABoAGwAcAB0AHgAcAB4AHwAgACEAIgAgACIAIwAkACUAJgAkACYAJwAoACkAKgAoACoAKwAsAC0ALgAsAC4ALwAwADEAMgAwADIAMwA0ADUANgA0ADYANwA4ADkAOgA4ADoAOwA8AD0APgA8AD4APwBAAEEAQgBAAEIAQwBEAEUARgBEAEYARwBIAEkASgBIAEoASwBMAE0ATgBMAE4ATwBQAFEAUgBQAFIAUwBUAFUAVgBUAFYAVwBYAFkAWgBYAFoAWwBcAF0AXgBcAF4AXwAYAAAAAwAYAAMAGQAfAAkACAAfAAgAHAAEAAwADwAEAA8ABQALABUAFAALABQACAAQACQAJwAQACcAEQAXAC0ALAAXACwAFAAoACAAIwAoACMAKQAvAB0AHAAvABwALABIABgAGwBIABsASQBPACEAIABPACAATAAkAFQAVwAkAFcAJQArAF0AXAArAFwAKABYAFAAUwBYAFMAWQBfAE0ATABfAEwAXAAwAEgASwAwAEsAMQA3AFEAUAA3AFAANABUADwAPwBUAD8AVQBbAEUARABbAEQAWABAADgAOwBAADsAQQBHADUANABHADQARAAAADAAMwAAADMAAQAHADkAOAAHADgABAA8ABAAEwA8ABMAPQBDAA0ADABDAAwAQAAYAEgAMAAYADAAAAAIABQALAAIACwAHAA4AEAADAA4AAwABABUACQAEABUABAAPAAgACgAXAAgAFwATABQAFgARABQAEQANABgAGEAYgBgAGIAYwBkAGUAZgBkAGYAZwBoAGkAagBoAGoAawBsAG0AbgBsAG4AbwBwAHEAcgBwAHIAcwB0AHUAdgB0AHYAdwB4AHkAegB4AHoAewB8AH0AfgB8AH4AfwCAAIEAggCAAIIAgwCEAIUAhgCEAIYAhwCIAIkAigCIAIoAiwCMAI0AjgCMAI4AjwCQAJEAkgCQAJIAkwCUAJUAlgCUAJYAlwCYAJkAmgCYAJoAmwCcAJ0AngCcAJ4AnwCgAKEAogCgAKIAowCkAKUApgCkAKYApwCoAKkAqgCoAKoAqwCsAK0ArgCsAK4ArwCwALEAsgCwALIAswC0ALUAtgC0ALYAtwC4ALkAugC4ALoAuwC8AL0AvgC8AL4AvwB4AGAAYwB4AGMAeQB/AGkAaAB/AGgAfABkAGwAbwBkAG8AZQBrAHUAdABrAHQAaABwAIQAhwBwAIcAcQB3AI0AjAB3AIwAdACIAIAAgwCIAIMAiQCPAH0AfACPAHwAjACoAHgAewCoAHsAqQCvAIEAgACvAIAArACEALQAtwCEALcAhQCLAL0AvACLALwAiAC4ALAAswC4ALMAuQC/AK0ArAC/AKwAvACQAKgAqwCQAKsAkQCXALEAsACXALAAlAC0AJwAnwC0AJ8AtQC7AKUApAC7AKQAuACgAJgAmwCgAJsAoQCnAJUAlACnAJQApABgAJAAkwBgAJMAYQBnAJkAmABnAJgAZACcAHAAcwCcAHMAnQCjAG0AbACjAGwAoAB4AKgAkAB4AJAAYABoAHQAjABoAIwAfACYAKAAbACYAGwAZAC0AIQAcAC0AHAAnACAAIgAvACAALwArACwALgApACwAKQAlAAAAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAYABkAGgAYABoAGwAcAB0AHgAcAB4AHwAgACEAIgAiACMAJAAkACUAJgAmACcAKAAoACkAIAAgACIAJAAkACYAKAAkACgAIAAqACsALAAqACwALQAuAC8AMAAuADAAMQAyADMANAA0ADUANgA2ADcAOAA4ADkAOgA6ADsAMgAyADQANgA2ADgAOgA2ADoAMgA8AD0APgA8AD4APwBAAEEAQgBAAEIAQwBEAEUARgBEAEYARwBIAEkASgBIAEoASwBMAE0ATgBMAE4ATwBQAFEAUgBQAFIAUwBUAFUAVgBUAFYAVwBYAFkAWgBYAFoAWwBcAF0AXgBeAF8AYABgAGEAYgBiAGMAZABkAGUAXABcAF4AYABgAGIAZABgAGQAXABmAGcAaABmAGgAaQBqAGsAbABqAGwAbQBuAG8AcABwAHEAcgByAHMAdAB0AHUAdgB2AHcAbgBuAHAAcgByAHQAdgByAHYAbgB4AHkAegB4AHoAewB8AH0AfgB8AH4AfwCAAIEAggCAAIIAgwCEAIUAhgCEAIYAhwCIAIkAigCIAIoAiwCMAI0AjgCMAI4AjwCQAJEAkgCQAJIAkwCUAJUAlgCUAJYAlwCYAJkAmgCaAJsAnACcAJ0AngCeAJ8AoACgAKEAmACYAJoAnACcAJ4AoACcAKAAmACiAKMApACiAKQApQCmAKcAqACmAKgAqQCqAKsArACsAK0ArgCuAK8AsACwALEAsgCyALMAqgCqAKwArgCuALAAsgCuALIAqgC0ALUAtgC0ALYAtwC4ALkAugC4ALoAuwC8AL0AvgC8AL4AvwDAAMEAwgDAAMIAwwDEAMUAxgDEAMYAxwDIAMkAygDIAMoAywDMAM0AzgDMAM4AzwDQANEA0gDQANIA0wDUANUA1gDWANcA2ADYANkA2gDaANsA3ADcAN0A1ADUANYA2ADYANoA3ADYANwA1ADeAN8A4ADeAOAA4QDiAOMA5ADiAOQA5QDmAOcA6ADoAOkA6gDqAOsA7ADsAO0A7gDuAO8A5gDmAOgA6gDqAOwA7gDqAO4A5gDwAPEA8gDwAPIA8wD0APUA9gD0APYA9wD4APkA+gD4APoA+wD8AP0A/gD8AP4A/wAAAQEBAgEAAQIBAwEEAQUBBgEEAQYBBwEIAQkBCgEIAQoBCwEMAQ0BDgEMAQ4BDwEQAREBEgEQARIBEwEUARUBFgEUARYBFwEYARkBGgEYARoBGwEcAR0BHgEcAR4BHwEgASEBIgEgASIBIwEkASUBJgEkASYBJwEoASkBKgEoASoBKwEsAS0BLgEsAS4BLwEwATEBMgEwATIBMwE0ATUBNgE0ATYBNwE4ATkBOgE4AToBOwE8AT0BPgE8AT4BPwFAAUEBQgFAAUIBQwFEAUUBRgFEAUYBRwFIAUkBSgFIAUoBSwFMAU0BTgFMAU4BTwEIAfAA8wAIAfMACQEPAfkA+AAPAfgADAH0APwA/wD0AP8A9QD7AAUBBAH7AAQB+AAAARQBFwEAARcBAQEHAR0BHAEHARwBBAEYARABEwEYARMBGQEfAQ0BDAEfAQwBHAE4AQgBCwE4AQsBOQE/AREBEAE/ARABPAEUAUQBRwEUAUcBFQEbAU0BTAEbAUwBGAFIAUABQwFIAUMBSQFPAT0BPAFPATwBTAEgATgBOwEgATsBIQEnAUEBQAEnAUABJAFEASwBLwFEAS8BRQFLATUBNAFLATQBSAEwASgBKwEwASsBMQE3ASUBJAE3ASQBNAHwACABIwHwACMB8QD3ACkBKAH3ACgB9AAsAQABAwEsAQMBLQEzAf0A/AAzAfwAMAEIATgBIAEIASAB8AD4AAQBHAH4ABwBDAEoATAB/AAoAfwA9ABEARQBAAFEAQABLAEQARgBTAEQAUwBPAFAAUgBNAFAATQBJAFQAVEBUgFQAVIBUwFUAVUBVgFUAVYBVwFYAVkBWgFYAVoBWwFcAV0BXgFcAV4BXwFgAWEBYgFgAWIBYwFkAWUBZgFkAWYBZwFoAWkBagFoAWoBawFsAW0BbgFsAW4BbwFwAXEBcgFwAXIBcwF0AXUBdgF0AXYBdwF4AXkBegF4AXoBewF8AX0BfgF8AX4BfwGAAYEBggGAAYIBgwGEAYUBhgGEAYYBhwGIAYkBigGIAYoBiwGMAY0BjgGMAY4BjwGQAZEBkgGQAZIBkwGUAZUBlgGUAZYBlwGYAZkBmgGYAZoBmwGcAZ0BngGcAZ4BnwGgAaEBogGgAaIBowGkAaUBpgGkAaYBpwGoAakBqgGoAaoBqwGsAa0BrgGsAa4BrwFoAVABUwFoAVMBaQFvAVkBWAFvAVgBbAFUAVwBXwFUAV8BVQFbAWUBZAFbAWQBWAFgAXQBdwFgAXcBYQFnAX0BfAFnAXwBZAF4AXABcwF4AXMBeQF/AW0BbAF/AWwBfAGYAWgBawGYAWsBmQGfAXEBcAGfAXABnAF0AaQBpwF0AacBdQF7Aa0BrAF7AawBeAGoAaABowGoAaMBqQGvAZ0BnAGvAZwBrAGAAZgBmwGAAZsBgQGHAaEBoAGHAaABhAGkAYwBjwGkAY8BpQGrAZUBlAGrAZQBqAGQAYgBiwGQAYsBkQGXAYUBhAGXAYQBlAFQAYABgwFQAYMBUQFXAYkBiAFXAYgBVAGMAWABYwGMAWMBjQGTAV0BXAGTAVwBkAFoAZgBgAFoAYABUAFYAWQBfAFYAXwBbAGIAZABXAGIAVwBVAGkAXQBYAGkAWABjAFwAXgBrAFwAawBnAGgAagBlAGgAZQBhAEAAAEAAgAAAAIAAwADAAIABAADAAQABQAFAAQABgAFAAYABwAHAAYACAAHAAgACQAJAAgACgAJAAoACwALAAoADAALAAwADQANAAwADgANAA4ADwAPAA4AEAAPABAAEQARABAAEgARABIAEwATABIAFAATABQAFQAVABQAFgAVABYAFwAXABYAGAAXABgAGQAZABgAGgAZABoAGwAbABoAHAAbABwAHQAdABwAHgAdAB4AHwAfAB4AIAAfACAAIQAhACAAIgAhACIAIwAjACIAJAAjACQAJQAlACQAJgAlACYAJwAnACYAKAAnACgAKQApACgAKgApACoAKwArACoALAArACwALQAuAC8AMAAwADEAMgAyADMANAA0ADUANgA2ADcAOAA4ADkAOgA6ADsAPAA8AD0APgA+AD8AQABAAEEAQgBCAEMARABEAEUALgAuADAAMgAyADQANgA2ADgAOgA6ADwAPgA+AEAAQgBCAEQALgAuADIANgA2ADoAPgA+AEIALgA2AD4ALgAtACwARgAtAEYARwBHAEYAAQBHAAEAAABIAEkASgBKAEsATABMAE0ATgBOAE8AUABQAFEAUgBSAFMAVABUAFUAVgBWAFcAWABYAFkAWgBaAFsAXABcAF0AXgBeAF8ASABIAEoATABMAE4AUABQAFIAVABUAFYAWABYAFoAXABcAF4ASABIAEwAUABQAFQAWABYAFwASABQAFgASABgAGEAYgBgAGIAYwBjAGIAZABjAGQAZQBlAGQAZgBlAGYAZwBnAGYAaABnAGgAaQBpAGgAagBpAGoAawBrAGoAbABrAGwAbQBtAGwAbgBtAG4AbwBvAG4AcABvAHAAcQBxAHAAcgBxAHIAcwBzAHIAdABzAHQAdQB1AHQAdgB1AHYAdwB3AHYAeAB3AHgAeQB5AHgAegB5AHoAewB7AHoAfAB7AHwAfQB9AHwAfgB9AH4AfwB/AH4AgAB/AIAAgQCBAIAAggCBAIIAgwCDAIIAhACDAIQAhQCFAIQAhgCFAIYAhwCHAIYAiACHAIgAiQCJAIgAigCJAIoAiwCLAIoAjACLAIwAjQCOAI8AkACQAJEAkgCSAJMAlACUAJUAlgCWAJcAmACYAJkAmgCaAJsAnACcAJ0AngCeAJ8AoACgAKEAogCiAKMApACkAKUAjgCOAJAAkgCSAJQAlgCWAJgAmgCaAJwAngCeAKAAogCiAKQAjgCOAJIAlgCWAJoAngCeAKIAjgCWAJ4AjgCNAIwApgCNAKYApwCnAKYAYQCnAGEAYACoAKkAqgCqAKsArACsAK0ArgCuAK8AsACwALEAsgCyALMAtAC0ALUAtgC2ALcAuAC4ALkAugC6ALsAvAC8AL0AvgC+AL8AqACoAKoArACsAK4AsACwALIAtAC0ALYAuAC4ALoAvAC8AL4AqACoAKwAsACwALQAuAC4ALwAqACwALgAqADAAMEAwgDAAMIAwwDEAMUAxgDEAMYAxwDIAMkAygDIAMoAywDMAM0AzgDMAM4AzwDQANEA0gDQANIA0wDUANUA1gDUANYA1wDYANkA2gDYANoA2wDcAN0A3gDcAN4A3wDgAOEA4gDgAOIA4wDkAOUA5gDkAOYA5wDoAOkA6gDoAOoA6wDsAO0A7gDsAO4A7wDwAPEA8gDwAPIA8wD0APUA9gD0APYA9wD4APkA+gD4APoA+wD8AP0A/gD8AP4A/wAAAQEBAgEAAQIBAwEEAQUBBgEEAQYBBwEIAQkBCgEIAQoBCwEMAQ0BDgEMAQ4BDwEQAREBEgEQARIBEwEUARUBFgEUARYBFwEYARkBGgEYARoBGwEcAR0BHgEcAR4BHwEgASEBIgEgASIBIwEkASUBJgEkASYBJwEoASkBKgEoASoBKwEsAS0BLgEsAS4BLwEwATEBMgEwATIBMwE0ATUBNgE0ATYBNwHwANgA2wDwANsA8QD3AOEA4AD3AOAA9ADcAOQA5wDcAOcA3QDjAO0A7ADjAOwA4ADoAPwA/wDoAP8A6QDvAAUBBAHvAAQB7AAAAfgA+wAAAfsAAQEHAfUA9AAHAfQABAEgAfAA8wAgAfMAIQEnAfkA+AAnAfgAJAH8ACwBLwH8AC8B/QADATUBNAEDATQBAAEwASgBKwEwASsBMQE3ASUBJAE3ASQBNAEIASABIwEIASMBCQEPASkBKAEPASgBDAEsARQBFwEsARcBLQEzAR0BHAEzARwBMAEYARABEwEYARMBGQEfAQ0BDAEfAQwBHAHYAAgBCwHYAAsB2QDfABEBEAHfABAB3AAUAegA6wAUAesAFQEbAeUA5AAbAeQAGAHwACABCAHwAAgB2ADgAOwABAHgAAQB9AAQARgB5AAQAeQA3AAsAfwA6AAsAegAFAH4AAABNAH4ADQBJAEoATABHAEoARwBDAE4ATkBOgE4AToBOwE8AT0BPgE8AT4BPwFAAUEBQgFAAUIBQwFEAUUBRgFEAUYBRwFIAUkBSgFIAUoBSwFMAU0BTgFMAU4BTwFQAVEBUgFQAVIBUwFTAVIBVAFTAVQBVQFVAVQBVgFVAVYBVwFXAVYBWAFXAVgBWQFZAVgBWgFZAVoBWwFbAVoBXAFbAVwBXQFdAVwBXgFdAV4BXwFfAV4BYAFfAWABYQFhAWABYgFhAWIBYwFjAWIBZAFjAWQBZQFmAWcBaAFoAWkBagFqAWsBbAFsAW0BbgFuAW8BcAFwAXEBZgFmAWgBagFqAWwBbgFuAXABZgFqAW4BZgFlAWQBcgFlAXIBcwFzAXIBUQFzAVEBUAF0AXUBdgF2AXcBeAF4AXkBegF6AXsBfAF8AX0BfgF+AX8BdAF0AXYBeAF4AXoBfAF8AX4BdAF4AXwBdAGAAYEBggGAAYIBgwGEAYUBhgGEAYYBhwGIAYkBigGIAYoBiwGMAY0BjgGMAY4BjwGQAZEBkgGQAZIBkwGUAZUBlgGUAZYBlwGYAZkBmgGYAZoBmwGbAZoBnAGbAZwBnQGdAZwBngGdAZ4BnwGfAZ4BoAGfAaABoQGhAaABogGhAaIBowGjAaIBpAGjAaQBpQGlAaQBpgGlAaYBpwGnAaYBqAGnAagBqQGpAagBqgGpAaoBqwGrAaoBrAGrAawBrQGuAa8BsAGwAbEBsgGyAbMBtAG0AbUBtgG2AbcBuAG4AbkBrgGuAbABsgGyAbQBtgG2AbgBrgGyAbYBrgGtAawBugGtAboBuwG7AboBmQG7AZkBmAG8Ab0BvgG+Ab8BwAHAAcEBwgHCAcMBxAHEAcUBxgHGAccBvAG8Ab4BwAHAAcIBxAHEAcYBvAHAAcQBvAEAAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAJABgAGQAJABkACgAaABsAHAAaABwAHQAeAAAAAwAeAAMAHwAFACAAIQAFACEABgAiACMAJAAiACQAJQAmAAwADwAmAA8AJwARACgAKQARACkAEgAqABQAFwAqABcAKwAYACwALQAYAC0AGQAbAC4ALwAbAC8AHAAwAB4AHwAwAB8AMQAgADIAMwAgADMAIQA0ACIAJQA0ACUANQA2ACYAJwA2ACcANwAoADgAOQAoADkAKQA6ACoAKwA6ACsAOwAsADwAPQAsAD0ALQAuAD4APwAuAD8ALwBAADAAMQBAADEAQQAyAEIAQwAyAEMAMwBEADQANQBEADUARQBGADYANwBGADcARwA4AEgASQA4AEkAOQBKADoAOwBKADsASwA8AEwATQA8AE0APQA+AE4ATwA+AE8APwBQAEAAQQBQAEEAUQBCAFIAUwBCAFMAQwBUAEQARQBUAEUAVQBWAEYARwBWAEcAVwBIAFgAWQBIAFkASQBaAEoASwBaAEsAWwBMAFwAXQBMAF0ATQBOAF4AXwBOAF8ATwBgAFAAUQBgAFEAYQBSAGIAYwBSAGMAUwBkAFQAVQBkAFUAZQBmAFYAVwBmAFcAZwBYAGgAaQBYAGkAWQBqAFoAWwBqAFsAawBcAAQABwBcAAcAXQBeAGwAbQBeAG0AXwANAGAAYQANAGEADgBiAG4AbwBiAG8AYwAVAGQAZQAVAGUAFgBwAGYAZwBwAGcAcQByAGoAawByAGsAcwAjAHQAdQAjAHUAJABoABoAHQBoAB0AaQB2ABAAEwB2ABMAdwB0AHgAeQB0AHkAdQABAHoAewABAHsAAgB8AAgACwB8AAsAfQB+AHYAdwB+AHcAfwB4AIAAgQB4AIEAeQB6AIIAgwB6AIMAewCEAHwAfQCEAH0AhQCGAH4AfwCGAH8AhwCAAIgAiQCAAIkAgQCCAIoAiwCCAIsAgwCMAIQAhQCMAIUAjQCOAIYAhwCOAIcAjwCIAJAAkQCIAJEAiQCKAJIAkwCKAJMAiwCUAIwAjQCUAI0AlQCWAI4AjwCWAI8AlwCQAJgAmQCQAJkAkQCSAJoAmwCSAJsAkwCcAJQAlQCcAJUAnQCeAJYAlwCeAJcAnwCYAKAAoQCYAKEAmQCaAKIAowCaAKMAmwCkAJwAnQCkAJ0ApQCmAJ4AnwCmAJ8ApwCgAKgAqQCgAKkAoQCiAKoAqwCiAKsAowCsAKQApQCsAKUArQCuAKYApwCuAKcArwCoALAAsQCoALEAqQCqALIAswCqALMAqwC0AKwArQC0AK0AtQC2AK4ArwC2AK8AtwCwALgAuQCwALkAsQCyALoAuwCyALsAswC8ALQAtQC8ALUAvQC+ALYAtwC+ALcAvwC4AMAAwQC4AMEAuQC6AMIAwwC6AMMAuwDEALwAvQDEAL0AxQDGAL4AvwDGAL8AxwDAAMgAyQDAAMkAwQDCAMoAywDCAMsAwwDMAMQAxQDMAMUAzQDOAMYAxwDOAMcAzwDIANAA0QDIANEAyQDKANIA0wDKANMAywDUAMwAzQDUAM0A1QDWAM4AzwDWAM8A1wDQANgA2QDQANkA0QDSANoA2wDSANsA0wDcANQA1QDcANUA3QDeANYA1wDeANcA3wDYAHIAcwDYAHMA2QDaAHAAcQDaAHEA2wBuANwA3QBuAN0AbwBsAN4A3wBsAN8AbQDbAHEAZwBnAFcARwBHADcAJwAnAA8ADgAOAGEAUQBRAEEAMQAxAB8AAwADAAIAewB7AIMAiwCLAJMAmwCbAKMAqwCrALMAuwC7AMMAywDLANMA2wDbAGcARwBHACcADgAOAFEAMQAxAAMAewB7AIsAmwCbAKsAuwC7AMsA2wDbAEcADgAOADEAewB7AJsAuwC7ANsADgAOAHsAuwByAG4AYgByAGIAagDYANwAbgDYAG4AcgBPAF8AbQBtAN8A1wDXAM8AxwDHAL8AtwC3AK8ApwCnAJ8AlwCXAI8AhwCHAH8AdwB3ABMAEgASACkAOQA5AEkAWQBZAGkAHQAdABwALwAvAD8ATwBPAG0A1wDXAMcAtwC3AKcAlwCXAIcAdwB3ABIAOQA5AFkAHQAdAC8ATwBPANcAtwC3AJcAdwB3ADkAHQAdAE8AtwC3AHcAHQBqAGIAUgBqAFIAWgBaAFIAQgBaAEIASgBKAEIAMgBKADIAOgA6ADIAIAA6ACAAKgAqACAABQAqAAUAFAAUAAUABAAUAAQAFQAVAAQAXAAVAFwAZABkAFwATABkAEwAVABUAEwAPABUADwARABEADwALABEACwANAA0ACwAGAA0ABgAIgAiABgACQAiAAkAIwAjAAkACAAjAAgAdAB0AAgAfAB0AHwAeAB4AHwAhAB4AIQAgACAAIQAjACAAIwAiACIAIwAlACIAJQAkACQAJQAnACQAJwAmACYAJwApACYAKQAoACgAKQArACgAKwAqACoAKwAtACoALQAsACwALQAvACwALwAuAC4ALwAxAC4AMQAwADAAMQAzADAAMwAyADIAMwA1ADIANQA0ADQANQA3ADQANwA2ADgAOEA4gDgAOIA4wDjAOIA5ADjAOQA5QDlAOQA5gDlAOYA5wDnAOYA6ADnAOgA6QDpAOgA6gDpAOoA6wDrAOoA7ADrAOwA7QDtAOwA7gDtAO4A7wDvAO4A8ADvAPAA8QDxAPAA8gDxAPIA8wDzAPIA9ADzAPQA9QD1APQA9gD1APYA9wD3APYA+AD3APgA+QD5APgA+gD5APoA+wD7APoA/AD7APwA/QD9APwA/gD9AP4A/wD/AP4AAAH/AAABAQEBAQABAgEBAQIBAwEDAQIBBAEDAQQBBQEFAQQBBgEFAQYBBwEHAQYBCAEHAQgBCQEJAQgBCgEJAQoBCwELAQoBDAELAQwBDQENAQwBDgENAQ4BDwEPAQ4BEAEPARABEQERARABEgERARIBEwETARIBFAETARQBFQEWARcBGAEYARkBGgEaARsBHAEcAR0BHgEeAR8BIAEgASEBIgEiASMBJAEkASUBJgEmAScBKAEoASkBKgEqASsBLAEsAS0BLgEuAS8BMAEwATEBFgEWARgBGgEaARwBHgEeASABIgEiASQBJgEmASgBKgEqASwBLgEuATABFgEWARoBHgEeASIBJgEmASoBLgEuARYBHgEeASYBLgEVARQBMgEVATIBMwEzATIB4QAzAeEA4AA0ATUBNgE2ATcBOAE4ATkBOgE6ATsBPAE8AT0BPgE+AT8BQAFAAUEBQgFCAUMBRAFEAUUBRgFGAUcBSAFIAUkBSgFKAUsBTAFMAU0BTgFOAU8BNAE0ATYBOAE4AToBPAE8AT4BQAFAAUIBRAFEAUYBSAFIAUoBTAFMAU4BNAE0ATgBPAE8AUABRAFEAUgBTAFMATQBPAE8AUQBTAFQAVEBUgFQAVIBUwFTAVIBVAFTAVQBVQFVAVQBVgFVAVYBVwFXAVYBWAFXAVgBWQFZAVgBWgFZAVoBWwFbAVoBXAFbAVwBXQFdAVwBXgFdAV4BXwFfAV4BYAFfAWABYQFhAWABYgFhAWIBYwFjAWIBZAFjAWQBZQFmAWcBaAFoAWkBagFqAWsBbAFsAW0BbgFuAW8BcAFwAXEBZgFmAWgBagFqAWwBbgFuAXABZgFqAW4BZgFlAWQBcgFlAXIBcwFzAXIBUQFzAVEBUAF0AXUBdgF2AXcBeAF4AXkBegF6AXsBfAF8AX0BfgF+AX8BdAF0AXYBeAF4AXoBfAF8AX4BdAF4AXwBdAGAAYEBggGAAYIBgwGEAYUBhgGEAYYBhwGIAYkBigGIAYoBiwGMAY0BjgGMAY4BjwGQAZEBkgGQAZIBkwGUAZUBlgGUAZYBlwGJAZgBmQGJAZkBigGaAZsBnAGaAZwBnQGeAYABgwGeAYMBnwGFAaABoQGFAaEBhgGiAaMBpAGiAaQBpQGmAYwBjwGmAY8BpwGRAagBqQGRAakBkgGqAZQBlwGqAZcBqwGYAawBrQGYAa0BmQGbAa4BrwGbAa8BnAGwAZ4BnwGwAZ8BsQGgAbIBswGgAbMBoQG0AaIBpQG0AaUBtQG2AaYBpwG2AacBtwGoAbgBuQGoAbkBqQG6AaoBqwG6AasBuwGsAbwBvQGsAb0BrQGuAb4BvwGuAb8BrwHAAbABsQHAAbEBwQGyAcIBwwGyAcMBswHEAbQBtQHEAbUBxQHGAbYBtwHGAbcBxwG4AcgByQG4AckBuQHKAboBuwHKAbsBywG8AcwBzQG8Ac0BvQG+Ac4BzwG+Ac8BvwHQAcABwQHQAcEB0QHCAdIB0wHCAdMBwwHUAcQBxQHUAcUB1QHWAcYBxwHWAccB1wHIAdgB2QHIAdkByQHaAcoBywHaAcsB2wHMAdwB3QHMAd0BzQHOAd4B3wHOAd8BzwHgAdAB0QHgAdEB4QHSAeIB4wHSAeMB0wHkAdQB1QHkAdUB5QHmAdYB1wHmAdcB5wHYAegB6QHYAekB2QHqAdoB2wHqAdsB6wHcAYQBhwHcAYcB3QHeAewB7QHeAe0B3wGNAeAB4QGNAeEBjgHiAe4B7wHiAe8B4wGVAeQB5QGVAeUBlgHwAeYB5wHwAecB8QHyAeoB6wHyAesB8wGjAfQB9QGjAfUBpAHoAZoBnQHoAZ0B6QH2AZABkwH2AZMB9wH0AfgB+QH0AfkB9QGBAfoB+wGBAfsBggH8AYgBiwH8AYsB/QH+AfYB9wH+AfcB/wH4AQACAQL4AQEC+QH6AQICAwL6AQMC+wEEAvwB/QEEAv0BBQIGAv4B/wEGAv8BBwIAAggCCQIAAgkCAQICAgoCCwICAgsCAwIMAgQCBQIMAgUCDQIOAgYCBwIOAgcCDwIIAhACEQIIAhECCQIKAhICEwIKAhMCCwIUAgwCDQIUAg0CFQIWAg4CDwIWAg8CFwIQAhgCGQIQAhkCEQISAhoCGwISAhsCEwIcAhQCFQIcAhUCHQIeAhYCFwIeAhcCHwIYAiACIQIYAiECGQIaAiICIwIaAiMCGwIkAhwCHQIkAh0CJQImAh4CHwImAh8CJwIgAigCKQIgAikCIQIiAioCKwIiAisCIwIsAiQCJQIsAiUCLQIuAiYCJwIuAicCLwIoAjACMQIoAjECKQIqAjICMwIqAjMCKwI0AiwCLQI0Ai0CNQI2Ai4CLwI2Ai8CNwIwAjgCOQIwAjkCMQIyAjoCOwIyAjsCMwI8AjQCNQI8AjUCPQI+AjYCNwI+AjcCPwI4AkACQQI4AkECOQI6AkICQwI6AkMCOwJEAjwCPQJEAj0CRQJGAj4CPwJGAj8CRwJAAkgCSQJAAkkCQQJCAkoCSwJCAksCQwJMAkQCRQJMAkUCTQJOAkYCRwJOAkcCTwJIAlACUQJIAlECSQJKAlICUwJKAlMCSwJUAkwCTQJUAk0CVQJWAk4CTwJWAk8CVwJQAlgCWQJQAlkCUQJSAloCWwJSAlsCUwJcAlQCVQJcAlUCXQJeAlYCVwJeAlcCXwJYAvIB8wFYAvMBWQJaAvAB8QFaAvEBWwLuAVwCXQLuAV0C7wHsAV4CXwLsAV8C7QFbAvEB5wHnAdcBxwHHAbcBpwGnAY8BjgGOAeEB0QHRAcEBsQGxAZ8BgwGDAYIB+wH7AQMCCwILAhMCGwIbAiMCKwIrAjMCOwI7AkMCSwJLAlMCWwJbAucBxwHHAacBjgGOAdEBsQGxAYMB+wH7AQsCGwIbAisCOwI7AksCWwJbAscBjgGOAbEB+wH7ARsCOwI7AlsCjgGOAfsBOwLyAe4B4gHyAeIB6gFYAlwC7gFYAu4B8gHPAd8B7QHtAV8CVwJXAk8CRwJHAj8CNwI3Ai8CJwInAh8CFwIXAg8CBwIHAv8B9wH3AZMBkgGSAakBuQG5AckB2QHZAekBnQGdAZwBrwGvAb8BzwHPAe0BVwJXAkcCNwI3AicCFwIXAgcC9wH3AZIBuQG5AdkBnQGdAa8BzwHPAVcCNwI3AhcC9wH3AbkBnQGdAc8BNwI3AvcBnQHqAeIB0gHqAdIB2gHaAdIBwgHaAcIBygHKAcIBsgHKAbIBugG6AbIBoAG6AaABqgGqAaABhQGqAYUBlAGUAYUBhAGUAYQBlQGVAYQB3AGVAdwB5AHkAdwBzAHkAcwB1AHUAcwBvAHUAbwBxAHEAbwBrAHEAawBtAG0AawBmAG0AZgBogGiAZgBiQGiAYkBowGjAYkBiAGjAYgB9AH0AYgB/AH0AfwB+AH4AfwBBAL4AQQCAAIAAgQCDAIAAgwCCAIIAgwCFAIIAhQCEAIQAhQCHAIQAhwCGAIYAhwCJAIYAiQCIAIgAiQCLAIgAiwCKAIoAiwCNAIoAjQCMAIwAjQCPAIwAjwCOAI4AjwCRAI4AkQCQAJAAkQCTAJAAkwCSAJIAkwCVAJIAlQCUAJQAlQCXAJQAlwCWAJgAmECYgJgAmICYwJjAmICZAJjAmQCZQJlAmQCZgJlAmYCZwJnAmYCaAJnAmgCaQJpAmgCagJpAmoCawJrAmoCbAJrAmwCbQJtAmwCbgJtAm4CbwJvAm4CcAJvAnACcQJxAnACcgJxAnICcwJzAnICdAJzAnQCdQJ1AnQCdgJ1AnYCdwJ3AnYCeAJ3AngCeQJ5AngCegJ5AnoCewJ7AnoCfAJ7AnwCfQJ9AnwCfgJ9An4CfwJ/An4CgAJ/AoACgQKBAoACggKBAoICgwKDAoIChAKDAoQChQKFAoQChgKFAoYChwKHAoYCiAKHAogCiQKJAogCigKJAooCiwKLAooCjAKLAowCjQKNAowCjgKNAo4CjwKPAo4CkAKPApACkQKRApACkgKRApICkwKTApIClAKTApQClQKWApcCmAKYApkCmgKaApsCnAKcAp0CngKeAp8CoAKgAqECogKiAqMCpAKkAqUCpgKmAqcCqAKoAqkCqgKqAqsCrAKsAq0CrgKuAq8CsAKwArEClgKWApgCmgKaApwCngKeAqACogKiAqQCpgKmAqgCqgKqAqwCrgKuArAClgKWApoCngKeAqICpgKmAqoCrgKuApYCngKeAqYCrgKVApQCsgKVArICswKzArICYQKzAmECYAK0ArUCtgK2ArcCuAK4ArkCugK6ArsCvAK8Ar0CvgK+Ar8CwALAAsECwgLCAsMCxALEAsUCxgLGAscCyALIAskCygLKAssCzALMAs0CzgLOAs8CtAK0ArYCuAK4AroCvAK8Ar4CwALAAsICxALEAsYCyALIAsoCzALMAs4CtAK0ArgCvAK8AsACxALEAsgCzALMArQCvAK8AsQCzALQAtEC0gLQAtIC0wLTAtIC1ALTAtQC1QLVAtQC1gLVAtYC1wLXAtYC2ALXAtgC2QLZAtgC2gLZAtoC2wLbAtoC3ALbAtwC3QLdAtwC3gLdAt4C3wLfAt4C4ALfAuAC4QLhAuAC4gLhAuIC4wLjAuIC5ALjAuQC5QLmAucC6ALoAukC6gLqAusC7ALsAu0C7gLuAu8C8ALwAvEC5gLmAugC6gLqAuwC7gLuAvAC5gLqAu4C5gLlAuQC8gLlAvIC8wLzAvIC0QLzAtEC0AL0AvUC9gL2AvcC+AL4AvkC+gL6AvsC/AL8Av0C/gL+Av8C9AL0AvYC+AL4AvoC/AL8Av4C9AL4AvwC9AIAAwEDAgMAAwIDAwMEAwUDBgMEAwYDBwMIAwkDCgMIAwoDCwMMAw0DDgMMAw4DDwMQAxEDEgMQAxIDEwMUAxUDFgMUAxYDFwMJAxgDGQMJAxkDCgMaAxsDHAMaAxwDHQMeAwADAwMeAwMDHwMFAyADIQMFAyEDBgMiAyMDJAMiAyQDJQMmAwwDDwMmAw8DJwMRAygDKQMRAykDEgMqAxQDFwMqAxcDKwMYAywDLQMYAy0DGQMbAy4DLwMbAy8DHAMwAx4DHwMwAx8DMQMgAzIDMwMgAzMDIQM0AyIDJQM0AyUDNQM2AyYDJwM2AycDNwMoAzgDOQMoAzkDKQM6AyoDKwM6AysDOwMsAzwDPQMsAz0DLQMuAz4DPwMuAz8DLwNAAzADMQNAAzEDQQMyA0IDQwMyA0MDMwNEAzQDNQNEAzUDRQNGAzYDNwNGAzcDRwM4A0gDSQM4A0kDOQNKAzoDOwNKAzsDSwM8A0wDTQM8A00DPQM+A04DTwM+A08DPwNQA0ADQQNQA0EDUQNCA1IDUwNCA1MDQwNUA0QDRQNUA0UDVQNWA0YDRwNWA0cDVwNIA1gDWQNIA1kDSQNaA0oDSwNaA0sDWwNMA1wDXQNMA10DTQNOA14DXwNOA18DTwNgA1ADUQNgA1EDYQNSA2IDYwNSA2MDUwNkA1QDVQNkA1UDZQNmA1YDVwNmA1cDZwNYA2gDaQNYA2kDWQNqA1oDWwNqA1sDawNcAwQDBwNcAwcDXQNeA2wDbQNeA20DXwMNA2ADYQMNA2EDDgNiA24DbwNiA28DYwMVA2QDZQMVA2UDFgNwA2YDZwNwA2cDcQNyA2oDawNyA2sDcwMjA3QDdQMjA3UDJANoAxoDHQNoAx0DaQN2AxADEwN2AxMDdwN0A3gDeQN0A3kDdQMBA3oDewMBA3sDAgN8AwgDCwN8AwsDfQN+A3YDdwN+A3cDfwN4A4ADgQN4A4EDeQN6A4IDgwN6A4MDewOEA3wDfQOEA30DhQOGA34DfwOGA38DhwOAA4gDiQOAA4kDgQOCA4oDiwOCA4sDgwOMA4QDhQOMA4UDjQOOA4YDhwOOA4cDjwOIA5ADkQOIA5EDiQOKA5IDkwOKA5MDiwOUA4wDjQOUA40DlQOWA44DjwOWA48DlwOQA5gDmQOQA5kDkQOSA5oDmwOSA5sDkwOcA5QDlQOcA5UDnQOeA5YDlwOeA5cDnwOYA6ADoQOYA6EDmQOaA6IDowOaA6MDmwOkA5wDnQOkA50DpQOmA54DnwOmA58DpwOgA6gDqQOgA6kDoQOiA6oDqwOiA6sDowOsA6QDpQOsA6UDrQOuA6YDpwOuA6cDrwOoA7ADsQOoA7EDqQOqA7IDswOqA7MDqwO0A6wDrQO0A60DtQO2A64DrwO2A68DtwOwA7gDuQOwA7kDsQOyA7oDuwOyA7sDswO8A7QDtQO8A7UDvQO+A7YDtwO+A7cDvwO4A8ADwQO4A8EDuQO6A8IDwwO6A8MDuwPEA7wDvQPEA70DxQPGA74DvwPGA78DxwPAA8gDyQPAA8kDwQPCA8oDywPCA8sDwwPMA8QDxQPMA8UDzQPOA8YDxwPOA8cDzwPIA9AD0QPIA9EDyQPKA9ID0wPKA9MDywPUA8wDzQPUA80D1QPWA84DzwPWA88D1wPQA9gD2QPQA9kD0QPSA9oD2wPSA9sD0wPcA9QD1QPcA9UD3QPeA9YD1wPeA9cD3wPYA3IDcwPYA3MD2QPaA3ADcQPaA3ED2wNuA9wD3QNuA90DbwNsA94D3wNsA98DbQPbA3EDZwNnA1cDRwNHAzcDJwMnAw8DDgMOA2EDUQNRA0EDMQMxAx8DAwMDAwIDewN7A4MDiwOLA5MDmwObA6MDqwOrA7MDuwO7A8MDywPLA9MD2wPbA2cDRwNHAycDDgMOA1EDMQMxAwMDewN7A4sDmwObA6sDuwO7A8sD2wPbA0cDDgMOAzEDewN7A5sDuwO7A9sDDgMOA3sDuwNyA24DYgNyA2IDagPYA9wDbgPYA24DcgNPA18DbQNtA98D1wPXA88DxwPHA78DtwO3A68DpwOnA58DlwOXA48DhwOHA38DdwN3AxMDEgMSAykDOQM5A0kDWQNZA2kDHQMdAxwDLwMvAz8DTwNPA20D1wPXA8cDtwO3A6cDlwOXA4cDdwN3AxIDOQM5A1kDHQMdAy8DTwNPA9cDtwO3A5cDdwN3AzkDHQMdA08DtwO3A3cDHQNqA2IDUgNqA1IDWgNaA1IDQgNaA0IDSgNKA0IDMgNKAzIDOgM6AzIDIAM6AyADKgMqAyADBQMqAwUDFAMUAwUDBAMUAwQDFQMVAwQDXAMVA1wDZANkA1wDTANkA0wDVANUA0wDPANUAzwDRANEAzwDLANEAywDNAM0AywDGAM0AxgDIgMiAxgDCQMiAwkDIwMjAwkDCAMjAwgDdAN0AwgDfAN0A3wDeAN4A3wDhAN4A4QDgAOAA4QDjAOAA4wDiAOIA4wDlAOIA5QDkAOQA5QDnAOQA5wDmAOYA5wDpAOYA6QDoAOgA6QDrAOgA6wDqAOoA6wDtAOoA7QDsAOwA7QDvAOwA7wDuAO4A7wDxAO4A8QDwAPAA8QDzAPAA8wDyAPIA8wD1APIA9QD0APQA9QD3APQA9wD2APgA+ED4gPgA+ID4wPjA+ID5APjA+QD5QPlA+QD5gPlA+YD5wPnA+YD6APnA+gD6QPpA+gD6gPpA+oD6wPrA+oD7APrA+wD7QPtA+wD7gPtA+4D7wPvA+4D8APvA/AD8QPxA/AD8gPxA/ID8wPzA/ID9APzA/QD9QP1A/QD9gP1A/YD9wP3A/YD+AP3A/gD+QP5A/gD+gP5A/oD+wP7A/oD/AP7A/wD/QP9A/wD/gP9A/4D/wP/A/4DAAT/AwAEAQQBBAAEAgQBBAIEAwQDBAIEBAQDBAQEBQQFBAQEBgQFBAYEBwQHBAYECAQHBAgECQQJBAgECgQJBAoECwQLBAoEDAQLBAwEDQQNBAwEDgQNBA4EDwQPBA4EEAQPBBAEEQQRBBAEEgQRBBIEEwQTBBIEFAQTBBQEFQQWBBcEGAQYBBkEGgQaBBsEHAQcBB0EHgQeBB8EIAQgBCEEIgQiBCMEJAQkBCUEJgQmBCcEKAQoBCkEKgQqBCsELAQsBC0ELgQuBC8EMAQwBDEEFgQWBBgEGgQaBBwEHgQeBCAEIgQiBCQEJgQmBCgEKgQqBCwELgQuBDAEFgQWBBoEHgQeBCIEJgQmBCoELgQuBBYEHgQeBCYELgQVBBQEMgQVBDIEMwQzBDIE4QMzBOED4AM0BDUENgQ2BDcEOAQ4BDkEOgQ6BDsEPAQ8BD0EPgQ+BD8EQARABEEEQgRCBEMERAREBEUERgRGBEcESARIBEkESgRKBEsETARMBE0ETgROBE8ENAQ0BDYEOAQ4BDoEPAQ8BD4EQARABEIERAREBEYESARIBEoETARMBE4ENAQ0BDgEPAQ8BEAERAREBEgETARMBDQEPAQ8BEQETARQBFEEUgRQBFIEUwRTBFIEVARTBFQEVQRVBFQEVgRVBFYEVwRXBFYEWARXBFgEWQRZBFgEWgRZBFoEWwRbBFoEXARbBFwEXQRdBFwEXgRdBF4EXwRfBF4EYARfBGAEYQRhBGAEYgRhBGIEYwRjBGIEZARjBGQEZQRmBGcEaARoBGkEagRqBGsEbARsBG0EbgRuBG8EcARwBHEEZgRmBGgEagRqBGwEbgRuBHAEZgRqBG4EZgRlBGQEcgRlBHIEcwRzBHIEUQRzBFEEUAR0BHUEdgR2BHcEeAR4BHkEegR6BHsEfAR8BH0EfgR+BH8EdAR0BHYEeAR4BHoEfAR8BH4EdAR4BHwEdASABIEEggSABIIEgwSEBIUEhgSEBIYEhwSIBIkEigSIBIoEiwSMBI0EjgSMBI4EjwSQBJEEkgSQBJIEkwSUBJUElgSUBJYElwSJBJgEmQSJBJkEigSaBJsEnASaBJwEnQSeBIAEgwSeBIMEnwSFBKAEoQSFBKEEhgSiBKMEpASiBKQEpQSmBIwEjwSmBI8EpwSRBKgEqQSRBKkEkgSqBJQElwSqBJcEqwSYBKwErQSYBK0EmQSbBK4ErwSbBK8EnASwBJ4EnwSwBJ8EsQSgBLIEswSgBLMEoQS0BKIEpQS0BKUEtQS2BKYEpwS2BKcEtwSoBLgEuQSoBLkEqQS6BKoEqwS6BKsEuwSsBLwEvQSsBL0ErQSuBL4EvwSuBL8ErwTABLAEsQTABLEEwQSyBMIEwwSyBMMEswTEBLQEtQTEBLUExQTGBLYEtwTGBLcExwS4BMgEyQS4BMkEuQTKBLoEuwTKBLsEywS8BMwEzQS8BM0EvQS+BM4EzwS+BM8EvwTQBMAEwQTQBMEE0QTCBNIE0wTCBNMEwwTUBMQExQTUBMUE1QTWBMYExwTWBMcE1wTIBNgE2QTIBNkEyQTaBMoEywTaBMsE2wTMBNwE3QTMBN0EzQTOBN4E3wTOBN8EzwTgBNAE0QTgBNEE4QTSBOIE4wTSBOME0wTkBNQE1QTkBNUE5QTmBNYE1wTmBNcE5wTYBOgE6QTYBOkE2QTqBNoE2wTqBNsE6wTcBIQEhwTcBIcE3QTeBOwE7QTeBO0E3wSNBOAE4QSNBOEEjgTiBO4E7wTiBO8E4wSVBOQE5QSVBOUElgTwBOYE5wTwBOcE8QTyBOoE6wTyBOsE8wSjBPQE9QSjBPUEpAToBJoEnQToBJ0E6QT2BJAEkwT2BJME9wT0BPgE+QT0BPkE9QSBBPoE+wSBBPsEggT8BIgEiwT8BIsE/QT+BPYE9wT+BPcE/wT4BAAFAQX4BAEF+QT6BAIFAwX6BAMF+wQEBfwE/QQEBf0EBQUGBf4E/wQGBf8EBwUABQgFCQUABQkFAQUCBQoFCwUCBQsFAwUMBQQFBQUMBQUFDQUOBQYFBwUOBQcFDwUIBRAFEQUIBREFCQUKBRIFEwUKBRMFCwUUBQwFDQUUBQ0FFQUWBQ4FDwUWBQ8FFwUQBRgFGQUQBRkFEQUSBRoFGwUSBRsFEwUcBRQFFQUcBRUFHQUeBRYFFwUeBRcFHwUYBSAFIQUYBSEFGQUaBSIFIwUaBSMFGwUkBRwFHQUkBR0FJQUmBR4FHwUmBR8FJwUgBSgFKQUgBSkFIQUiBSoFKwUiBSsFIwUsBSQFJQUsBSUFLQUuBSYFJwUuBScFLwUoBTAFMQUoBTEFKQUqBTIFMwUqBTMFKwU0BSwFLQU0BS0FNQU2BS4FLwU2BS8FNwUwBTgFOQUwBTkFMQUyBToFOwUyBTsFMwU8BTQFNQU8BTUFPQU+BTYFNwU+BTcFPwU4BUAFQQU4BUEFOQU6BUIFQwU6BUMFOwVEBTwFPQVEBT0FRQVGBT4FPwVGBT8FRwVABUgFSQVABUkFQQVCBUoFSwVCBUsFQwVMBUQFRQVMBUUFTQVOBUYFRwVOBUcFTwVIBVAFUQVIBVEFSQVKBVIFUwVKBVMFSwVUBUwFTQVUBU0FVQVWBU4FTwVWBU8FVwVQBVgFWQVQBVkFUQVSBVoFWwVSBVsFUwVcBVQFVQVcBVUFXQVeBVYFVwVeBVcFXwVYBfIE8wRYBfMEWQVaBfAE8QRaBfEEWwXuBFwFXQXuBF0F7wTsBF4FXwXsBF8F7QRbBfEE5wTnBNcExwTHBLcEpwSnBI8EjgSOBOEE0QTRBMEEsQSxBJ8EgwSDBIIE+wT7BAMFCwULBRMFGwUbBSMFKwUrBTMFOwU7BUMFSwVLBVMFWwVbBecExwTHBKcEjgSOBNEEsQSxBIME+wT7BAsFGwUbBSsFOwU7BUsFWwVbBccEjgSOBLEE+wT7BBsFOwU7BVsFjgSOBPsEOwXyBO4E4gTyBOIE6gRYBVwF7gRYBe4E8gTPBN8E7QTtBF8FVwVXBU8FRwVHBT8FNwU3BS8FJwUnBR8FFwUXBQ8FBwUHBf8E9wT3BJMEkgSSBKkEuQS5BMkE2QTZBOkEnQSdBJwErwSvBL8EzwTPBO0EVwVXBUcFNwU3BScFFwUXBQcF9wT3BJIEuQS5BNkEnQSdBK8EzwTPBFcFNwU3BRcF9wT3BLkEnQSdBM8ENwU3BfcEnQTqBOIE0gTqBNIE2gTaBNIEwgTaBMIEygTKBMIEsgTKBLIEugS6BLIEoAS6BKAEqgSqBKAEhQSqBIUElASUBIUEhASUBIQElQSVBIQE3ASVBNwE5ATkBNwEzATkBMwE1ATUBMwEvATUBLwExATEBLwErATEBKwEtAS0BKwEmAS0BJgEogSiBJgEiQSiBIkEowSjBIkEiASjBIgE9AT0BIgE/AT0BPwE+AT4BPwEBAX4BAQFAAUABQQFDAUABQwFCAUIBQwFFAUIBRQFEAUQBRQFHAUQBRwFGAUYBRwFJAUYBSQFIAUgBSQFLAUgBSwFKAUoBSwFNAUoBTQFMAUwBTQFPAUwBTwFOAU4BTwFRAU4BUQFQAVABUQFTAVABUwFSAVIBUwFVAVIBVQFUAVQBVQFXAVQBVwFWAVgBWEFYgVgBWIFYwVjBWIFZAVjBWQFZQVlBWQFZgVlBWYFZwVnBWYFaAVnBWgFaQVpBWgFagVpBWoFawVrBWoFbAVrBWwFbQVtBWwFbgVtBW4FbwVvBW4FcAVvBXAFcQVxBXAFcgVxBXIFcwVzBXIFdAVzBXQFdQV1BXQFdgV1BXYFdwV3BXYFeAV3BXgFeQV5BXgFegV5BXoFewV7BXoFfAV7BXwFfQV9BXwFfgV9BX4FfwV/BX4FgAV/BYAFgQWBBYAFggWBBYIFgwWDBYIFhAWDBYQFhQWFBYQFhgWFBYYFhwWHBYYFiAWHBYgFiQWJBYgFigWJBYoFiwWLBYoFjAWLBYwFjQWNBYwFjgWNBY4FjwWPBY4FkAWPBZAFkQWRBZAFkgWRBZIFkwWTBZIFlAWTBZQFlQWWBZcFmAWYBZkFmgWaBZsFnAWcBZ0FngWeBZ8FoAWgBaEFogWiBaMFpAWkBaUFpgWmBacFqAWoBakFqgWqBasFrAWsBa0FrgWuBa8FsAWwBbEFlgWWBZgFmgWaBZwFngWeBaAFogWiBaQFpgWmBagFqgWqBawFrgWuBbAFlgWWBZoFngWeBaIFpgWmBaoFrgWuBZYFngWeBaYFrgWVBZQFsgWVBbIFswWzBbIFYQWzBWEFYAW0BbUFtgW2BbcFuAW4BbkFugW6BbsFvAW8Bb0FvgW+Bb8FwAXABcEFwgXCBcMFxAXEBcUFxgXGBccFyAXIBckFygXKBcsFzAXMBc0FzgXOBc8FtAW0BbYFuAW4BboFvAW8Bb4FwAXABcIFxAXEBcYFyAXIBcoFzAXMBc4FtAW0BbgFvAW8BcAFxAXEBcgFzAXMBbQFvAW8BcQFzAXQBdEF0gXQBdIF0wXTBdIF1AXTBdQF1QXVBdQF1gXVBdYF1wXXBdYF2AXXBdgF2QXZBdgF2gXZBdoF2wXbBdoF3AXbBdwF3QXdBdwF3gXdBd4F3wXfBd4F4AXfBeAF4QXhBeAF4gXhBeIF4wXjBeIF5AXjBeQF5QXmBecF6AXoBekF6gXqBesF7AXsBe0F7gXuBe8F8AXwBfEF5gXmBegF6gXqBewF7gXuBfAF5gXqBe4F5gXlBeQF8gXlBfIF8wXzBfIF0QXzBdEF0AX0BfUF9gX2BfcF+AX4BfkF+gX6BfsF/AX8Bf0F/gX+Bf8F9AX0BfYF+AX4BfoF/AX8Bf4F9AX4BfwF9AUABgEGAgYABgIGAwYEBgUGBgYEBgYGBwYIBgkGCgYIBgoGCwYMBg0GDgYMBg4GDwYQBhEGEgYQBhIGEwYUBhUGFgYUBhYGFwYYBhkGGgYaBhsGHAYcBh0GHgYeBh8GGAYYBhoGHAYcBh4GGAYgBiEGIgYgBiIGIwYkBiUGJgYkBiYGJwYoBikGKgYqBisGLAYsBi0GLgYuBi8GKAYoBioGLAYsBi4GKAYwBjEGMgYwBjIGMwY0BjUGNgY0BjYGNwY4BjkGOgY4BjoGOwY8Bj0GPgY8Bj4GPwZABkEGQgZABkIGQwZEBkUGRgZEBkYGRwZIBkkGSgZKBksGTAZMBk0GTgZOBk8GSAZIBkoGTAZMBk4GSAZQBlEGUgZQBlIGUwZUBlUGVgZUBlYGVwZYBlkGWgZaBlsGXAZcBl0GXgZeBl8GWAZYBloGXAZcBl4GWAZgBmEGYgZgBmIGYwZkBmUGZgZkBmYGZwZoBmkGagZoBmoGawZsBm0GbgZsBm4GbwZwBnEGcgZwBnIGcwZ0BnUGdgZ0BnYGdwZpBngGeQZpBnkGagZ6BnsGfAZ6BnwGfQZ+BmAGYwZ+BmMGfwZlBoAGgQZlBoEGZgaCBoMGhAaCBoQGhQaGBmwGbwaGBm8GhwZxBogGiQZxBokGcgaKBnQGdwaKBncGiwZ4BowGjQZ4Bo0GeQZ7Bo4GjwZ7Bo8GfAaQBn4GfwaQBn8GkQaABpIGkwaABpMGgQaUBoIGhQaUBoUGlQaWBoYGhwaWBocGlwaIBpgGmQaIBpkGiQaaBooGiwaaBosGmwaMBpwGnQaMBp0GjQaOBp4GnwaOBp8GjwagBpAGkQagBpEGoQaSBqIGowaSBqMGkwakBpQGlQakBpUGpQamBpYGlwamBpcGpwaYBqgGqQaYBqkGmQaqBpoGmwaqBpsGqwacBqwGrQacBq0GnQaeBq4GrwaeBq8GnwawBqAGoQawBqEGsQaiBrIGswaiBrMGowa0BqQGpQa0BqUGtQa2BqYGpwa2BqcGtwaoBrgGuQaoBrkGqQa6BqoGqwa6BqsGuwasBrwGvQasBr0GrQauBr4GvwauBr8GrwbABrAGsQbABrEGwQayBsIGwwayBsMGswbEBrQGtQbEBrUGxQbGBrYGtwbGBrcGxwa4BsgGyQa4BskGuQbKBroGuwbKBrsGywa8BmQGZwa8BmcGvQa+BswGzQa+Bs0GvwZtBsAGwQZtBsEGbgbCBs4GzwbCBs8GwwZ1BsQGxQZ1BsUGdgbQBsYGxwbQBscG0QbSBsoGywbSBssG0waDBtQG1QaDBtUGhAbIBnoGfQbIBn0GyQbWBnAGcwbWBnMG1wbUBtgG2QbUBtkG1QZhBtoG2wZhBtsGYgbcBmgGawbcBmsG3QbeBtYG1wbeBtcG3wbYBuAG4QbYBuEG2QbaBuIG4wbaBuMG2wbkBtwG3QbkBt0G5QbmBt4G3wbmBt8G5wbgBugG6QbgBukG4QbiBuoG6wbiBusG4wbsBuQG5QbsBuUG7QbuBuYG5wbuBucG7wboBvAG8QboBvEG6QbqBvIG8wbqBvMG6wb0BuwG7Qb0Bu0G9Qb2Bu4G7wb2Bu8G9wbwBvgG+QbwBvkG8QbyBvoG+wbyBvsG8wb8BvQG9Qb8BvUG/Qb+BvYG9wb+BvcG/wb4BgAHAQf4BgEH+Qb6BgIHAwf6BgMH+wYEB/wG/QYEB/0GBQcGB/4G/wYGB/8GBwcABwgHCQcABwkHAQcCBwoHCwcCBwsHAwcMBwQHBQcMBwUHDQcOBwYHBwcOBwcHDwcIBxAHEQcIBxEHCQcKBxIHEwcKBxMHCwcUBwwHDQcUBw0HFQcWBw4HDwcWBw8HFwcQBxgHGQcQBxkHEQcSBxoHGwcSBxsHEwccBxQHFQccBxUHHQceBxYHFwceBxcHHwcYByAHIQcYByEHGQcaByIHIwcaByMHGwckBxwHHQckBx0HJQcmBx4HHwcmBx8HJwcgBygHKQcgBykHIQciByoHKwciBysHIwcsByQHJQcsByUHLQcuByYHJwcuBycHLwcoBzAHMQcoBzEHKQcqBzIHMwcqBzMHKwc0BywHLQc0By0HNQc2By4HLwc2By8HNwcwBzgHOQcwBzkHMQcyBzoHOwcyBzsHMwc8BzQHNQc8BzUHPQc+BzYHNwc+BzcHPwc4B9IG0wY4B9MGOQc6B9AG0QY6B9EGOwfOBjwHPQfOBj0HzwbMBj4HPwfMBj8HzQY7B9EGxwbHBrcGpwanBpcGhwaHBm8GbgZuBsEGsQaxBqEGkQaRBn8GYwZjBmIG2wbbBuMG6wbrBvMG+wb7BgMHCwcLBxMHGwcbByMHKwcrBzMHOwc7B8cGpwanBocGbgZuBrEGkQaRBmMG2wbbBusG+wb7BgsHGwcbBysHOwc7B6cGbgZuBpEG2wbbBvsGGwcbBzsHbgZuBtsGGwfSBs4GwgbSBsIGygY4BzwHzgY4B84G0gavBr8GzQbNBj8HNwc3By8HJwcnBx8HFwcXBw8HBwcHB/8G9wb3Bu8G5wbnBt8G1wbXBnMGcgZyBokGmQaZBqkGuQa5BskGfQZ9BnwGjwaPBp8GrwavBs0GNwc3BycHFwcXBwcH9wb3BucG1wbXBnIGmQaZBrkGfQZ9Bo8GrwavBjcHFwcXB/cG1wbXBpkGfQZ9Bq8GFwcXB9cGfQbKBsIGsgbKBrIGuga6BrIGoga6BqIGqgaqBqIGkgaqBpIGmgaaBpIGgAaaBoAGigaKBoAGZQaKBmUGdAZ0BmUGZAZ0BmQGdQZ1BmQGvAZ1BrwGxAbEBrwGrAbEBqwGtAa0BqwGnAa0BpwGpAakBpwGjAakBowGlAaUBowGeAaUBngGggaCBngGaQaCBmkGgwaDBmkGaAaDBmgG1AbUBmgG3AbUBtwG2AbYBtwG5AbYBuQG4AbgBuQG7AbgBuwG6AboBuwG9AboBvQG8AbwBvQG/AbwBvwG+Ab4BvwGBAf4BgQHAAcABwQHDAcABwwHCAcIBwwHFAcIBxQHEAcQBxQHHAcQBxwHGAcYBxwHJAcYByQHIAcgByQHLAcgBywHKAcoBywHNAcoBzQHMAcwBzQHPAcwBzwHOAcAAAEAAgAAAAIAAwAEAAUABgAEAAYABwAHAAYACAAHAAgACQAKAAsADAAKAAwADQANAAwADgANAA4ADwAFABAAEQAFABEABgAGABEAEgAGABIACAALABMAFAALABQADAAMABQAFQAMABUADgAQABYAFwAQABcAEQARABcAGAARABgAEgATABkAGgATABoAFAAUABoAGwAUABsAFQAWABwAHQAWAB0AFwAXAB0AHgAXAB4AGAAZAB8AIAAZACAAGgAaACAAIQAaACEAGwAcACIAIwAcACMAHQAdACMAJAAdACQAHgAfACUAJgAfACYAIAAgACYAJwAgACcAIQAiACgAKQAiACkAIwAjACkAKgAjACoAJAAlACsALAAlACwAJgAmACwALQAmAC0AJwAoAC4ALwAoAC8AKQApAC8AMAApADAAKgArADEAMgArADIALAAsADIAMwAsADMALQAuADQANQAuADUALwAvADUANgAvADYAMAAxADcAOAAxADgAMgAyADgAOQAyADkAMwA0ADoAOwA0ADsANQA1ADsAPAA1ADwANgA3AD0APgA3AD4AOAA4AD4APwA4AD8AOQA6AEAAQQA6AEEAOwA7AEIAQwA7AEMAPAA9AEQARQA9AEUAPgA+AEUARgA+AEYAPwBAAEcASABAAEgAQQBCAEkASgBCAEoAQwBEAEsATABEAEwARQBFAEwATQBFAE0ARgBHAE4ATwBHAE8ASABJAFAAUQBJAFEASgBLAFIAUwBLAFMATABMAFMAVABMAFQATQBVAFYAVwBVAFcAWABZAFoAWwBZAFsAXABdAF4AXwBdAF8AYABgAF8AYQBgAGEAYgBjAGQAZQBjAGUAZgBmAGUAZwBmAGcAaABeAGkAagBeAGoAXwBfAGoAawBfAGsAYQBkAGwAbQBkAG0AZQBlAG0AbgBlAG4AZwBpAG8AcABpAHAAagBqAHAAcQBqAHEAawBsAHIAcwBsAHMAbQBtAHMAdABtAHQAbgBvAHUAdgBvAHYAcABwAHYAdwBwAHcAcQByAHgAeQByAHkAcwBzAHkAegBzAHoAdAB1AHsAfAB1AHwAdgB2AHwAfQB2AH0AdwB4AH4AfwB4AH8AeQB5AH8AgAB5AIAAegB7AIEAggB7AIIAfAB8AIIAgwB8AIMAfQB+AIQAhQB+AIUAfwB/AIUAhgB/AIYAgACBAIcAiACBAIgAggCCAIgAiQCCAIkAgwCEAIoAiwCEAIsAhQCFAIsAjACFAIwAhgCHAI0AjgCHAI4AiACIAI4AjwCIAI8AiQCKAJAAkQCKAJEAiwCLAJEAkgCLAJIAjACNAJMAlACNAJQAjgCOAJQAlQCOAJUAjwCQAJYAlwCQAJcAkQCRAJcAmACRAJgAkgCTAJkAmgCTAJoAlACUAJsAnACUAJwAlQCWAJ0AngCWAJ4AlwCXAJ4AnwCXAJ8AmACZAKAAoQCZAKEAmgCbAKIAowCbAKMAnACdAKQApQCdAKUAngCeAKUApgCeAKYAnwCgAKcAqACgAKgAoQCiAKkAqgCiAKoAowCkAKsArACkAKwApQClAKwArQClAK0ApgCuAK8AsACuALAAsQCyALMAtACyALQAtQC1ALQAtgC1ALYAtwC3ALYAuAC3ALgAuQC5ALgAugC5ALoAuwC7ALoAvAC7ALwAvQC9ALwAvgC9AL4AvwC/AL4AwAC/AMAAwQDBAMAAwgDBAMIAwwDDAMIAxADDAMQAxQDFAMQAxgDFAMYAxwDHAMYAyADHAMgAyQDJAMgAygDJAMoAywDLAMoAzADLAMwAzQDNAMwAzgDNAM4AzwDQANEA0gDSANMA1ADUANUA1gDWANcA2ADYANkA2gDaANsA3ADcAN0A3gDeAN8A0ADQANIA1ADUANYA2ADYANoA3ADcAN4A0ADQANQA2ADYANwA0ADPAM4A4ADPAOAA4QDhAOAAswDhALMAsgDiAOMA5ADkAOUA5gDmAOcA6ADoAOkA6gDqAOsA7ADsAO0A7gDuAO8A8ADwAPEA4gDiAOQA5gDmAOgA6gDqAOwA7gDuAPAA4gDiAOYA6gDqAO4A4gD6uTqtj9gAADJl2zYlyAAAdY3pPcQVAAAyZds2JcgAAFGPTT2QGAAAMmXbNiXIAADWu56sV9sAADJl2zYlyAAA1ruerFfbAAA8ecsWkSIAAFGPTT2QGAAAPHnLFpEiAAC9jtk7lBsAADx5yxaRIgAAQrsmq1/eAAA8ecsWkSIAAEK7Jqtf3gAAI0Y16bRoAAC9jtk7lBsAACNGNem0aAAACYxhOhAdAAAjRjXptGgAAI64sqnb3wAAI0Y16bRoAACOuLKp298AAPXpJcl4cQAACYxhOhAdAAD16SXJeHEAANGIyTkoHAAA9eklyXhxAABWtRap794AAPXpJcl4cQAAVrUWqe/eAADOmiXJ2zcAANGIyTkoHAAAzpolyds3AADxhmE6XBkAAM6aJcnbNwAAdrOyqSfcAADOmiXJ2zcAAHazsqkn3AAAxIY16W/dAADxhmE6XBkAAMSGNelv3QAAiYfZO1gWAADEhjXpb90AAA60Jqsj2QAAxIY16W/dAAC9jtk7lBsAAC/deHEYMAAAUY9NPZAYAAAv3XhxGDAAAHWN6T3EFQAAL914cRgwAAA5ik093BQAAC/deHEYMAAAiYfZO1gWAAAv3XhxGDAAAPGGYTpcGQAAL914cRgwAADRiMk5KBwAAC/deHEYMAAACYxhOhAdAAAv3XhxGDAAAA60Jqsj2QAA3bnLFkyXAACJh9k7WBYAAN25yxZMlwAAOYpNPdwUAADducsWTJcAAL62nqyj1wAA3bnLFkyXAAC+tp6so9cAAAsW2zaIjgAAOYpNPdwUAAALFts2iI4AAHWN6T3EFQAACxbbNoiOAAD6uTqtj9gAAAsW2zaIjgAAvraerKPXAADRIoiO6M8AAPq5Oq2P2AAA0SKIjujPAADWu56sV9sAANEiiI7ozwAAQrsmq1/eAADRIoiO6M8AAI64sqnb3wAA0SKIjujPAABWtRap794AANEiiI7ozwAAdrOyqSfcAADRIoiO6M8AAA60Jqsj2QAA0SKIjujPAABZiMU8JA8AABgxlCgJkQAAWYjqVqwYAAAYMZQoCZEAAEGOElb4GgAAGDGUKAmRAABBju07cBEAABgxlCgJkQAAQY7tO3ARAAA7dsgQ6dEAAEGOElb4GgAAO3bIEOnRAACxkApUhSAAADt2yBDp0QAAsZDpOfgWAAA7dsgQ6dEAALGQ6Tn4FgAAO3Y47xcuAACxkApUhSAAADt2OO8XLgAAQY4GUhEmAAA7djjvFy4AAEGO4TeEHAAAO3Y47xcuAABBjuE3hBwAABgxbNf3bgAAQY4GUhEmAAAYMWzX924AAFmILlFdKAAAGDFs1/duAABZiA030B4AABgxbNf3bgAAWYgNN9AeAADozmzX924AAFmILlFdKAAA6M5s1/duAABxggZSESYAAOjObNf3bgAAcYLhN4QcAADozmzX924AAHGC4TeEHAAAxYk47xcuAABxggZSESYAAMWJOO8XLgAAAYAKVIUgAADFiTjvFy4AAAGA6Tn4FgAAxYk47xcuAACxkApUhSAAAAAAPHjVKwAAQY4SVvgaAAAAADx41SsAAFmI6lasGAAAAAA8eNUrAABxghJW+BoAAAAAPHjVKwAAAYAKVIUgAAAAADx41SsAAHGCBlIRJgAAAAA8eNUrAABZiC5RXSgAAAAAPHjVKwAAQY4GUhEmAAAAADx41SsAAAGA6Tn4FgAAxYnIEOnRAAABgApUhSAAAMWJyBDp0QAAcYISVvgaAADFicgQ6dEAAHGC7TtwEQAAxYnIEOnRAABxgu07cBEAAOjOlCgJkQAAcYISVvgaAADozpQoCZEAAFmI6lasGAAA6M6UKAmRAABZiMU8JA8AAOjOlCgJkQAAcYLtO3ARAAAAAMSHK9QAAFmIxTwkDwAAAADEhyvUAABBju07cBEAAAAAxIcr1AAAsZDpOfgWAAAAAMSHK9QAAEGO4TeEHAAAAADEhyvUAABZiA030B4AAAAAxIcr1AAAcYLhN4QcAAAAAMSHK9QAAAGA6Tn4FgAAAADEhyvUAAAGRjqtj9gAAPXp2zaIjgAAi3LpPcQVAAD16ds2iI4AAMd1TT3cFAAA9enbNoiOAABCSZ6so9cAAPXp2zaIjgAAQkmerKPXAAAjRssWTJcAAMd1TT3cFAAAI0bLFkyXAAB3eNk7WBYAACNGyxZMlwAA8ksmqyPZAAAjRssWTJcAAPJLJqsj2QAAPHk16W/dAAB3eNk7WBYAADx5Nelv3QAAD3lhOlwZAAA8eTXpb90AAIpMsqkn3AAAPHk16W/dAACKTLKpJ9wAADJlJcnbNwAAD3lhOlwZAAAyZSXJ2zcAAC93yTkoHAAAMmUlyds3AACqShap794AADJlJcnbNwAAqkoWqe/eAAALFiXJeHEAAC93yTkoHAAACxYlyXhxAAD3c2E6EB0AAAsWJcl4cQAAckeyqdvfAAALFiXJeHEAAHJHsqnb3wAA3bk16bRoAAD3c2E6EB0AAN25Nem0aAAAQ3HZO5QbAADduTXptGgAAL5EJqtf3gAA3bk16bRoAAB3eNk7WBYAANEieHEYMAAAx3VNPdwUAADRInhxGDAAAIty6T3EFQAA0SJ4cRgwAACvcE09kBgAANEieHEYMAAAQ3HZO5QbAADRInhxGDAAAPdzYToQHQAA0SJ4cRgwAAAvd8k5KBwAANEieHEYMAAAD3lhOlwZAADRInhxGDAAAL5EJqtf3gAAxIbLFpEiAABDcdk7lBsAAMSGyxaRIgAAr3BNPZAYAADEhssWkSIAACpEnqxX2wAAxIbLFpEiAAAqRJ6sV9sAAM6a2zYlyAAAr3BNPZAYAADOmts2JcgAAIty6T3EFQAAzprbNiXIAAAGRjqtj9gAAM6a2zYlyAAAKkSerFfbAAAv3YiO6M8AAAZGOq2P2AAAL92IjujPAABCSZ6so9cAAC/diI7ozwAA8ksmqyPZAAAv3YiO6M8AAIpMsqkn3AAAL92IjujPAACqShap794AAC/diI7ozwAAckeyqdvfAAAv3YiO6M8AAL5EJqtf3gAAL92IjujPAACnd8U8JA8AABgxlCgJkQAAp3fqVqwYAAAYMZQoCZEAAI99Elb4GgAAGDGUKAmRAACPfe07cBEAABgxlCgJkQAAj33tO3ARAAA7dsgQ6dEAAI99Elb4GgAAO3bIEOnRAAD/fwpUhSAAADt2yBDp0QAA/3/pOfgWAAA7dsgQ6dEAAP9/6Tn4FgAAO3Y47xcuAAD/fwpUhSAAADt2OO8XLgAAj30GUhEmAAA7djjvFy4AAI994TeEHAAAO3Y47xcuAACPfeE3hBwAABgxbNf3bgAAj30GUhEmAAAYMWzX924AAKd3LlFdKAAAGDFs1/duAACndw030B4AABgxbNf3bgAAp3cNN9AeAADozmzX924AAKd3LlFdKAAA6M5s1/duAAC/cQZSESYAAOjObNf3bgAAv3HhN4QcAADozmzX924AAL9x4TeEHAAAxYk47xcuAAC/cQZSESYAAMWJOO8XLgAAT28KVIUgAADFiTjvFy4AAE9v6Tn4FgAAxYk47xcuAAD/fwpUhSAAAAAAPHjVKwAAj30SVvgaAAAAADx41SsAAKd36lasGAAAAAA8eNUrAAC/cRJW+BoAAAAAPHjVKwAAT28KVIUgAAAAADx41SsAAL9xBlIRJgAAAAA8eNUrAACndy5RXSgAAAAAPHjVKwAAj30GUhEmAAAAADx41SsAAE9v6Tn4FgAAxYnIEOnRAABPbwpUhSAAAMWJyBDp0QAAv3ESVvgaAADFicgQ6dEAAL9x7TtwEQAAxYnIEOnRAAC/ce07cBEAAOjOlCgJkQAAv3ESVvgaAADozpQoCZEAAKd36lasGAAA6M6UKAmRAACnd8U8JA8AAOjOlCgJkQAAv3HtO3ARAAAAAMSHK9QAAKd3xTwkDwAAAADEhyvUAACPfe07cBEAAAAAxIcr1AAA/3/pOfgWAAAAAMSHK9QAAI994TeEHAAAAADEhyvUAACndw030B4AAAAAxIcr1AAAv3HhN4QcAAAAAMSHK9QAAE9v6Tn4FgAAAADEhyvUAACc7CQV/SwAAPftgoJIEQAAvOz4FdUvAAB58IOFESIAADTqaBZFLwAAcN6FiA8fAAC46QQWvSwAAO7bBIYHDgAAKO3sGP0vAAC47kcO/n0AACTq9BgRLwAAL93IEbx5AAA06mgWRS8AAPDeAQO9ewAAvOz4FdUvAAC47kD+v34AAEDp/BgBLAAAQYHBA8gQAAC46QQWvSwAAMGBevNIEQAANOpoFkUvAAADhH35zx4AACTq9BgRLwAAg4TDBxAhAAB07m0iyS0AAHjvViz7dgAA2O5hJUEsAAC68l06OHEAADDs8STlKwAAcuKcOPduAABs62Ui4SwAALDe1St5cwAA8O41JgkpAAA58D9+hw4AAMzrUSUxKQAAMeA9e0YNAAAw7PEk5SsAADLj/HlNGgAA2O5hJUEsAAC58b17jh0AAIjqXSLVKQAABIaRI8cPAABs62Ui4SwAAIWJ0SNQIAAAMOzxJOUrAADHjVkyThwAAMzrUSUxKQAABouZMgYMAACc7CQVoOUAAPftgoK47gAAuOkEFuTlAADu2wSG+fEAADTqaBZY4wAAcN6FiPHgAAC87PgVyOIAAHnwg4Xv3QAAQOn8GKDmAABBgcEDOO8AACTq9BiQ4wAAg4TDB/DeAAA06mgWWOMAAAOEffkx4QAAuOkEFuTlAADBgXrzuO4AACjt7Big4gAAuO5HDgKCAAC87PgVyOIAALjuQP5BgQAANOpoFljjAADw3gEDQ4QAACTq9BiQ4wAAL93IEUSGAADw7jUmlOkAADnwP3558QAA2O5hJVzmAAC58b17cuIAADDs8SS45gAAMuP8ebPlAADM61ElbOkAADHgPXu68gAAdO5tItTkAAB471YsBYkAAGzrZSLA5QAAsN7VK4eMAAAw7PEkuOYAAHLinDgJkQAA2O5hJVzmAAC68l06yI4AAIjqXSLM6AAABIaRIznwAADM61ElbOkAAAaLmTL68wAAMOzxJLjmAADHjVkysuMAAGzrZSLA5QAAhYnRI7DfAABkEyQV/SwAAAkSgoJIEQAASBYEFr0sAAASJASGBw4AAMwVaBZFLwAAkCGFiA8fAABEE/gV1S8AAIcPg4URIgAAwBb8GAEsAAC/fsEDyBAAANwV9BgRLwAAfXvDBxAhAADMFWgWRS8AAP17ffnPHgAASBYEFr0sAAA/fnrzSBEAANgS7Bj9LwAASBFHDv59AABEE/gV1S8AAEgRQP6/fgAAzBVoFkUvAAAQIQEDvXsAANwV9BgRLwAA0SLIEbx5AAAQETUmCSkAAMcPP36HDgAAKBFhJUEsAABHDr17jh0AANAT8STlKwAAzhz8eU0aAAA0FFElMSkAAM8fPXtGDQAAjBFtIsktAACIEFYs+3YAAJQUZSLhLAAAUCHVK3lzAADQE/Ek5SsAAI4dnDj3bgAAKBFhJUEsAABGDV06OHEAAHgVXSLVKQAA/HmRI8cPAAA0FFElMSkAAPp0mTIGDAAA0BPxJOUrAAA5clkyThwAAJQUZSLhLAAAe3bRI1AgAABkEyQVoOUAAAkSgoK47gAARBP4FcjiAACHD4OF790AAMwVaBZY4wAAkCGFiPHgAABIFgQW5OUAABIkBIb58QAA2BLsGKDiAABIEUcOAoIAANwV9BiQ4wAA0SLIEUSGAADMFWgWWOMAABAhAQNDhAAARBP4FcjiAABIEUD+QYEAAMAW/Big5gAAv37BAzjvAABIFgQW5OUAAD9+evO47gAAzBVoFljjAAD9e335MeEAANwV9BiQ4wAAfXvDB/DeAAAQETUmlOkAAMcPP3558QAANBRRJWzpAADPHz17uvIAANAT8SS45gAAzhz8ebPlAAAoEWElXOYAAEcOvXty4gAAeBVdIszoAAD8eZEjOfAAAJQUZSLA5QAAe3bRI7DfAADQE/EkuOYAADlyWTKy4wAANBRRJWzpAAD6dJky+vMAAIwRbSLU5AAAiBBWLAWJAAAoEWElXOYAAEYNXTrIjgAA0BPxJLjmAACOHZw4CZEAAJQUZSLA5QAAUCHVK4eMAADw7m0lhSIAAAGAAAAAAAAA8O7BJ4UiAAABgAAAAAAAAPDuwSekHgAAAYAAAAAAAADw7m0lpB4AAAGAAAAAAAAA8O5tJaQeAAAAAAAAAYAAAPDuwSekHgAAAAAAAAGAAAAQEcEnpB4AAAAAAAABgAAAEBFtJaQeAAAAAAAAAYAAABARbSWkHgAA/38AAAAAAAAQEcEnpB4AAP9/AAAAAAAAEBHBJ4UiAAD/fwAAAAAAABARbSWFIgAA/38AAAAAAAAQEW0lhSIAAAAAAAD/fwAAEBHBJ4UiAAAAAAAA/38AAPDuwSeFIgAAAAAAAP9/AADw7m0lhSIAAAAAAAD/fwAA8O5tJaQeAAAAAAGAAAAAABARbSWkHgAAAAABgAAAAAAQEW0lhSIAAAAAAYAAAAAA8O5tJYUiAAAAAAGAAAAAABARwSekHgAAAAD/fwAAAADw7sEnpB4AAAAA/38AAAAA8O7BJ4UiAAAAAP9/AAAAABARwSeFIgAAAAD/fwAAAADw7m0l4BYAAAGAAAAAAAAA8O7BJ+AWAAABgAAAAAAAAPDuwScAEwAAAYAAAAAAAADw7m0lABMAAAGAAAAAAAAA8O5tJQATAAAAAAAAAYAAAPDuwScAEwAAAAAAAAGAAAAQEcEnABMAAAAAAAABgAAAEBFtJQATAAAAAAAAAYAAABARbSUAEwAA/38AAAAAAAAQEcEnABMAAP9/AAAAAAAAEBHBJ+AWAAD/fwAAAAAAABARbSXgFgAA/38AAAAAAAAQEW0l4BYAAAAAAAD/fwAAEBHBJ+AWAAAAAAAA/38AAPDuwSfgFgAAAAAAAP9/AADw7m0l4BYAAAAAAAD/fwAA8O5tJQATAAAAAAGAAAAAABARbSUAEwAAAAABgAAAAAAQEW0l4BYAAAAAAYAAAAAA8O5tJeAWAAAAAAGAAAAAABARwScAEwAAAAD/fwAAAADw7sEnABMAAAAA/38AAAAA8O7BJ+AWAAAAAP9/AAAAABARwSfgFgAAAAD/fwAAAADw7m0lQAsAAAGAAAAAAAAA8O7BJ0ALAAABgAAAAAAAAPDuwSdgBwAAAYAAAAAAAADw7m0lYAcAAAGAAAAAAAAA8O5tJWAHAAAAAAAAAYAAAPDuwSdgBwAAAAAAAAGAAAAQEcEnYAcAAAAAAAABgAAAEBFtJWAHAAAAAAAAAYAAABARbSVgBwAA/38AAAAAAAAQEcEnYAcAAP9/AAAAAAAAEBHBJ0ALAAD/fwAAAAAAABARbSVACwAA/38AAAAAAAAQEW0lQAsAAAAAAAD/fwAAEBHBJ0ALAAAAAAAA/38AAPDuwSdACwAAAAAAAP9/AADw7m0lQAsAAAAAAAD/fwAA8O5tJWAHAAAAAAGAAAAAABARbSVgBwAAAAABgAAAAAAQEW0lQAsAAAAAAYAAAAAA8O5tJUALAAAAAAGAAAAAABARwSdgBwAAAAD/fwAAAADw7sEnYAcAAAAA/38AAAAA8O7BJ0ALAAAAAP9/AAAAABARwSdACwAAAAD/fwAAAADw7m0lnP8AAAGAAAAAAAAA8O7BJ5z/AAABgAAAAAAAAPDuwSe8+wAAAYAAAAAAAADw7m0lvPsAAAGAAAAAAAAA8O5tJbz7AAAAAAAAAYAAAPDuwSe8+wAAAAAAAAGAAAAQEcEnvPsAAAAAAAABgAAAEBFtJbz7AAAAAAAAAYAAABARbSW8+wAA/38AAAAAAAAQEcEnvPsAAP9/AAAAAAAAEBHBJ5z/AAD/fwAAAAAAABARbSWc/wAA/38AAAAAAAAQEW0lnP8AAAAAAAD/fwAAEBHBJ5z/AAAAAAAA/38AAPDuwSec/wAAAAAAAP9/AADw7m0lnP8AAAAAAAD/fwAA8O5tJbz7AAAAAAGAAAAAABARbSW8+wAAAAABgAAAAAAQEW0lnP8AAAAAAYAAAAAA8O5tJZz/AAAAAAGAAAAAABARwSe8+wAAAAD/fwAAAADw7sEnvPsAAAAA/38AAAAA8O7BJ5z/AAAAAP9/AAAAABARwSec/wAAAAD/fwAAAADD2mgGoSUAAHjvQoKIEAAAw9qoBoUmAAB58UOFUCEAAPvZyAZlJgAA8eFEhw8eAADb2agGoSUAALDeQ4WHDgAAw9qQB8kmAAB473jvvn0AANvZkAeFJgAAsN558b16AAD72cgGZSYAAPHh8eG8eAAAw9qoBoUmAAB58bDevXoAAJvZkAehJQAAQoJ474gQAADb2agGoSUAAEOFsN6HDgAA+9nIBmUmAABEh/HhDx4AANvZkAeFJgAAQ4V58VAhAADD2owOySYAAHjviBC+fQAAw9pwD4UmAAB58VAhvXoAAPvZUA9lJgAA8eEPHrx4AADb2YwOhSYAALDehw69egAAw9q0D6ElAAB47759iBAAANvZcA+hJQAAsN69eocOAAD72VAPZSYAAPHhvHgPHgAAw9pwD4UmAAB58b16UCEAAJvZjA6hJQAAQoKIEIgQAADb2YwOhSYAAEOFhw5QIQAA+9lQD2UmAABEhw8eDx4AANvZcA+hJQAAQ4VQIYcOAADD2mgGJOIAAHjvQoJ47wAA29moBiTiAACw3kOFefEAAPvZyAZc4QAA8eFEh/HhAADD2qgGPOEAAHnxQ4Ww3gAAm9mQByTiAABCgnjveO8AANvZkAc84QAAQ4V58bDeAAD72cgGXOEAAESH8eHx4QAA29moBiTiAABDhbDeefEAAMPakAf44AAAeO9470KCAADD2qgGPOEAAHnxsN5DhQAA+9nIBlzhAADx4fHhRIcAANvZkAc84QAAsN558UOFAADD2rQPJOIAAHjvvn147wAAw9pwDzzhAAB58b16sN4AAPvZUA9c4QAA8eG8ePHhAADb2XAPJOIAALDevXp58QAAw9qMDvjgAAB474gQQoIAANvZjA484QAAsN6HDkOFAAD72VAPXOEAAPHhDx5EhwAAw9pwDzzhAAB58VAhQ4UAAJvZjA4k4gAAQoKIEHjvAADb2XAPJOIAAEOFUCF58QAA+9lQD1zhAABEhw8e8eEAANvZjA484QAAQ4WHDrDeAABP3GgGoSUAAIgQQoKIEAAAN92oBqElAABQIUOFhw4AABfdyAZlJgAADx5Ehw8eAABP3KgGhSYAAIcOQ4VQIQAAe92QB6ElAAC+fXjviBAAADfdkAeFJgAAvXp58VAhAAAX3cgGZSYAALx48eEPHgAAN92oBqElAAC9erDehw4AAE/ckAfJJgAAiBB47759AABP3KgGhSYAAIcOsN69egAAF93IBmUmAAAPHvHhvHgAADfdkAeFJgAAUCF58b16AABP3LQPoSUAAIgQvn2IEAAAT9xwD4UmAACHDr16UCEAABfdUA9lJgAADx68eA8eAAA33XAPoSUAAFAhvXqHDgAAT9yMDskmAACIEIgQvn0AADfdjA6FJgAAUCGHDr16AAAX3VAPZSYAAA8eDx68eAAAT9xwD4UmAACHDlAhvXoAAHvdjA6hJQAAvn2IEIgQAAA33XAPoSUAAL16UCGHDgAAF91QD2UmAAC8eA8eDx4AADfdjA6FJgAAvXqHDlAhAABP3GgGJOIAAIgQQoJ47wAAT9yoBjzhAACHDkOFsN4AABfdyAZc4QAADx5Eh/HhAAA33agGJOIAAFAhQ4V58QAAT9yQB/jgAACIEHjvQoIAADfdkAc84QAAUCF58UOFAAAX3cgGXOEAAA8e8eFEhwAAT9yoBjzhAACHDrDeQ4UAAHvdkAck4gAAvn1473jvAAA33agGJOIAAL16sN558QAAF93IBlzhAAC8ePHh8eEAADfdkAc84QAAvXp58bDeAABP3LQPJOIAAIgQvn147wAAN91wDyTiAABQIb16efEAABfdUA9c4QAADx68ePHhAABP3HAPPOEAAIcOvXqw3gAAe92MDiTiAAC+fYgQeO8AADfdjA484QAAvXqHDrDeAAAX3VAPXOEAALx4Dx7x4QAAN91wDyTiAAC9elAhefEAAE/cjA744AAAiBCIEEKCAABP3HAPPOEAAIcOUCFDhQAAF91QD1zhAAAPHg8eRIcAADfdjA484QAAUCGHDkOFAACxI2gGoSUAAHjvQoKIEAAAsSOoBoUmAAB58UOFUCEAAOkiyAZlJgAA8eFEhw8eAADJIqgGoSUAALDeQ4WHDgAAsSOQB8kmAAB473jvvn0AAMkikAeFJgAAsN558b16AADpIsgGZSYAAPHh8eG8eAAAsSOoBoUmAAB58bDevXoAAIUikAehJQAAQoJ474gQAADJIqgGoSUAAEOFsN6HDgAA6SLIBmUmAABEh/HhDx4AAMkikAeFJgAAQ4V58VAhAACxI4wOySYAAHjviBC+fQAAsSNwD4UmAAB58VAhvXoAAOkiUA9lJgAA8eEPHrx4AADJIowOhSYAALDehw69egAAsSO0D6ElAAB47759iBAAAMkicA+hJQAAsN69eocOAADpIlAPZSYAAPHhvHgPHgAAsSNwD4UmAAB58b16UCEAAIUijA6hJQAAQoKIEIgQAADJIowOhSYAAEOFhw5QIQAA6SJQD2UmAABEhw8eDx4AAMkicA+hJQAAQ4VQIYcOAACxI2gGJOIAAHjvQoJ47wAAySKoBiTiAACw3kOFefEAAOkiyAZc4QAA8eFEh/HhAACxI6gGPOEAAHnxQ4Ww3gAAhSKQByTiAABCgnjveO8AAMkikAc84QAAQ4V58bDeAADpIsgGXOEAAESH8eHx4QAAySKoBiTiAABDhbDeefEAALEjkAf44AAAeO9470KCAACxI6gGPOEAAHnxsN5DhQAA6SLIBlzhAADx4fHhRIcAAMkikAc84QAAsN558UOFAACxI7QPJOIAAHjvvn147wAAsSNwDzzhAAB58b16sN4AAOkiUA9c4QAA8eG8ePHhAADJInAPJOIAALDevXp58QAAsSOMDvjgAAB474gQQoIAAMkijA484QAAsN6HDkOFAADpIlAPXOEAAPHhDx5EhwAAsSNwDzzhAAB58VAhQ4UAAIUijA4k4gAAQoKIEHjvAADJInAPJOIAAEOFUCF58QAA6SJQD1zhAABEhw8e8eEAAMkijA484QAAQ4WHDrDeAAA9JWgGoSUAAIgQQoKIEAAAJSaoBqElAABQIUOFhw4AAAUmyAZlJgAADx5Ehw8eAAA9JagGhSYAAIcOQ4VQIQAAZSaQB6ElAAC+fXjviBAAACUmkAeFJgAAvXp58VAhAAAFJsgGZSYAALx48eEPHgAAJSaoBqElAAC9erDehw4AAD0lkAfJJgAAiBB47759AAA9JagGhSYAAIcOsN69egAABSbIBmUmAAAPHvHhvHgAACUmkAeFJgAAUCF58b16AAA9JbQPoSUAAIgQvn2IEAAAPSVwD4UmAACHDr16UCEAAAUmUA9lJgAADx68eA8eAAAlJnAPoSUAAFAhvXqHDgAAPSWMDskmAACIEIgQvn0AACUmjA6FJgAAUCGHDr16AAAFJlAPZSYAAA8eDx68eAAAPSVwD4UmAACHDlAhvXoAAGUmjA6hJQAAvn2IEIgQAAAlJnAPoSUAAL16UCGHDgAABSZQD2UmAAC8eA8eDx4AACUmjA6FJgAAvXqHDlAhAAA9JWgGJOIAAIgQQoJ47wAAPSWoBjzhAACHDkOFsN4AAAUmyAZc4QAADx5Eh/HhAAAlJqgGJOIAAFAhQ4V58QAAPSWQB/jgAACIEHjvQoIAACUmkAc84QAAUCF58UOFAAAFJsgGXOEAAA8e8eFEhwAAPSWoBjzhAACHDrDeQ4UAAGUmkAck4gAAvn1473jvAAAlJqgGJOIAAL16sN558QAABSbIBlzhAAC8ePHh8eEAACUmkAc84QAAvXp58bDeAAA9JbQPJOIAAIgQvn147wAAJSZwDyTiAABQIb16efEAAAUmUA9c4QAADx68ePHhAAA9JXAPPOEAAIcOvXqw3gAAZSaMDiTiAAC+fYgQeO8AACUmjA484QAAvXqHDrDeAAAFJlAPXOEAALx4Dx7x4QAAJSZwDyTiAAC9elAhefEAAD0ljA744AAAiBCIEEKCAAA9JXAPPOEAAIcOUCFDhQAABSZQD1zhAAAPHg8eRIcAACUmjA484QAAUCGHDkOFAADAD4AJjPcAAED+QoJLFwAAvBDwCbD4AADFCkOF0SIAAJwPJApc+QAAv/xEh5UqAACcDvAJhPgAAHnwQ4XQIAAABBFwCwT5AACiRXjvNWoAAJgPcAuo+QAA2zZ58blyAACcDyQKXPkAABw48eH3bgAAvBDwCbD4AAAiRbDec2YAAEgOcAvQ+AAAlqt4769eAACcDvAJhPgAAJessN4tWwAAnA8kClz5AABduPHhsmUAAJgPcAuo+QAA3bh58XRpAAAEEVAPBPkAAKJFiBA1agAAvBDUELD4AAAiRVAhc2YAAJwPnBBc+QAAHDgPHvduAACYD1APqPkAANs2hw65cgAAwA9EEYz3AABA/r59SxcAAJwO1BCE+AAAefC9etAgAACcD5wQXPkAAL/8vHiVKgAAvBDUELD4AADFCr160SIAAEgOUA/Q+AAAlquIEK9eAACYD1APqPkAAN24hw50aQAAnA+cEFz5AABduA8esmUAAJwO1BCE+AAAl6xQIS1bAACwCoAJrPEAALXoQoJA/gAAjAnwCaTyAAAv3UOFxQoAANwIJAqI8QAAa9VEh7/8AAC0CfAJiPAAADDfQ4V58AAAOAlwC/DyAADLlXjvokUAAJAIcAuE8QAAR4158ds2AADcCCQKiPEAAAmR8eEcOAAAjAnwCaTyAACNmbDeIkUAAGwJcAs08AAAUaF475arAAC0CfAJiPAAANOksN6XrAAA3AgkCojxAABOmvHhXbgAAJAIcAuE8QAAjJZ58d24AACwCkQRrPEAALXovn1A/gAAtAnUEIjwAAAw3716efAAANwInBCI8QAAa9W8eL/8AACMCdQQpPIAAC/dvXrFCgAAbAlQDzTwAABRoYgQlqsAAJAIUA+E8QAAjJaHDt24AADcCJwQiPEAAE6aDx5duAAAtAnUEIjwAADTpFAhl6wAADgJUA/w8gAAy5WIEKJFAACMCdQQpPIAAI2ZUCEiRQAA3AicEIjxAAAJkQ8eHDgAAJAIUA+E8QAAR42HDts2AACra4AJTqgAAEsXQoLAAQAAz2zwCVKnAADRIkOFO/UAAH9tJApyqAAAlSpEh0EDAACnbPAJcqkAANAgQ4WHDwAAI21wCwqnAAA1anjvXroAAMttcAt2qAAAuXJ58SXJAAB/bSQKcqgAAPdu8eHkxwAAz2zwCVKnAABzZrDe3roAAO9scAvGqQAAr15472pUAACnbPAJcqkAAC1bsN5pUwAAf20kCnKoAACyZfHho0cAAMttcAt2qAAAdGl58SNHAACra0QRTqgAAEsXvn3AAQAAp2zUEHKpAADQIL16hw8AAH9tnBByqAAAlSq8eEEDAADPbNQQUqcAANEivXo79QAA72xQD8apAACvXogQalQAAMttUA92qAAAdGmHDiNHAAB/bZwQcqgAALJlDx6jRwAAp2zUEHKpAAAtW1AhaVMAACNtUA8KpwAANWqIEF66AADPbNQQUqcAAHNmUCHeugAAf22cEHKoAAD3bg8e5McAAMttUA92qAAAuXKHDiXJAACbZoAJbqIAAMABQoK16AAAn2XwCUqhAAA79UOFL90AAL9mJAqaoAAAQQNEh2vVAAC/Z/AJcqEAAIcPQ4Uw3wAAV2VwC/agAABeunjvy5UAAMNmcAtOoAAAJcl58UeNAAC/ZiQKmqAAAOTH8eEJkQAAn2XwCUqhAADeurDejZkAABNocAsqoQAAalR471GhAAC/Z/AJcqEAAGlTsN7TpAAAv2YkCpqgAACjR/HhTpoAAMNmcAtOoAAAI0d58YyWAACbZkQRbqIAAMABvn216AAAv2fUEHKhAACHD716MN8AAL9mnBCaoAAAQQO8eGvVAACfZdQQSqEAADv1vXov3QAAE2hQDyqhAABqVIgQUaEAAMNmUA9OoAAAI0eHDoyWAAC/ZpwQmqAAAKNHDx5OmgAAv2fUEHKhAABpU1Ah06QAAFdlUA/2oAAAXrqIEMuVAACfZdQQSqEAAN66UCGNmQAAv2acEJqgAADkxw8eCZEAAMNmUA9OoAAAJcmHDkeNAABEH3QFx8oAALLi/Hjx4QAAAlw0DaauAACy4vx48eEAAIJbzAx6rQAAsuL8ePHhAADEHgwFl8kAALLi/Hjx4QAAxB4MBZfJAACnzKVKk6UAAIJbzAx6rQAAp8ylSpOlAABKW7gLtqwAAKfMpUqTpQAAjB74A9PIAACnzKVKk6UAAIwe+APTyAAAJsoAAMaLAABKW7gLtqwAACbKAADGiwAAbltkCqasAAAmygAAxosAALAeoALDyAAAJsoAAMaLAACwHqACw8gAAG/cW7VQngAAbltkCqasAABv3Fu1UJ4AAOJbUAlOrQAAb9xbtVCeAAAkH4wBb8kAAG/cW7VQngAAJB+MAW/JAAD++wSHLNYAAOJbUAlOrQAA/vsEhyzWAAB2XOQIcq4AAP77BIcs1gAAuB8kAY/KAAD++wSHLNYAALgfJAGPygAATh0Ehw8eAAB2XOQIcq4AAE4dBIcPHgAA9lxQCZ6vAABOHQSHDx4AADkgjAG/ywAATh0Ehw8eAAA5IIwBv8sAAFkzW7VtWgAA9lxQCZ6vAABZM1u1bVoAAC5dZApisAAAWTNbtW1aAABxIKACg8wAAFkzW7VtWgAAcSCgAoPMAADaNQAAOnQAAC5dZApisAAA2jUAADp0AAAKXbgLdrAAANo1AAA6dAAATSD4A5PMAADaNQAAOnQAAEpbuAu2rAAAeXPHDqbKAACCW8wMeq0AAHlzxw6mygAAAlw0DaauAAB5c8cOpsoAAJZczAzKrwAAeXPHDqbKAAAKXbgLdrAAAHlzxw6mygAALl1kCmKwAAB5c8cOpsoAAPZcUAmerwAAeXPHDqbKAAB2XOQIcq4AAHlzxw6mygAA4ltQCU6tAAB5c8cOpsoAAG5bZAqmrAAAeXPHDqbKAABNIPgDk8wAAJEjpUqwYQAACl24C3awAACRI6VKsGEAAJZczAzKrwAAkSOlSrBhAADYHwwF68sAAJEjpUqwYQAA2B8MBevLAAACBPx41CkAAJZczAzKrwAAAgT8eNQpAAACXDQNpq4AAAIE/HjUKQAARB90BcfKAAACBPx41CkAANgfDAXrywAAh4w58Vo1AABEH3QFx8oAAIeMOfFaNQAAxB4MBZfJAACHjDnxWjUAAIwe+APTyAAAh4w58Vo1AACwHqACw8gAAIeMOfFaNQAAJB+MAW/JAACHjDnxWjUAALgfJAGPygAAh4w58Vo1AAA5IIwBv8sAAIeMOfFaNQAAcSCgAoPMAACHjDnxWjUAAE0g+AOTzAAAh4w58Vo1AAB7cCwHhY8AAAAAAAABgAAAe3DUC4WPAAAAAAAAAYAAAH901AsNkAAAECEAAEOEAAB/dCwHDZAAABAhAABDhAAAP3jUC5mRAAAgQAAACZEAAD94LAeZkQAAIEAAAAmRAABze9QLEZQAAG1aAACTpQAAc3ssBxGUAABtWgAAk6UAAOt91AtFlwAA924AAOC/AADrfSwHRZcAAPduAADgvwAAd3/UCwWbAAC9ewAA8N4AAHd/LAcFmwAAvXsAAPDeAAD/f9QLCZ8AAP9/AAAAAAAA/38sBwmfAAD/fwAAAAAAAHd/1AsOowAAvXsAABAhAAB3fywHDqMAAL17AAAQIQAA633UC8qmAAD3bgAAIEAAAOt9LAfKpgAA924AACBAAABze9QLAqoAAG1aAABtWgAAc3ssBwKqAABtWgAAbVoAAD941At6rAAAIEAAAPduAAA/eCwHeqwAACBAAAD3bgAAf3TUCwauAAAQIQAAvXsAAH90LAcGrgAAECEAAL17AAB7cNQLjq4AAAAAAAD/fwAAe3AsB46uAAAAAAAA/38AAHds1AsGrgAA8N4AAL17AAB3bCwHBq4AAPDeAAC9ewAAu2jUC3qsAADgvwAA924AALtoLAd6rAAA4L8AAPduAACDZdQLAqoAAJOlAABtWgAAg2UsBwKqAACTpQAAbVoAAAtj1AvKpgAACZEAACBAAAALYywHyqYAAAmRAAAgQAAAf2HUCw6jAABDhAAAECEAAH9hLAcOowAAQ4QAABAhAAD3YNQLCZ8AAAGAAAAAAAAA92AsBwmfAAABgAAAAAAAAH9h1AsFmwAAQ4QAAPDeAAB/YSwHBZsAAEOEAADw3gAAC2PUC0WXAAAJkQAA4L8AAAtjLAdFlwAACZEAAOC/AACDZdQLEZQAAJOlAACTpQAAg2UsBxGUAACTpQAAk6UAALto1AuZkQAA4L8AAAmRAAC7aCwHmZEAAOC/AAAJkQAAP3jUC5mRAAAAAP9/AAAAAH901AsNkAAAAAD/fwAAAAB7cNQLhY8AAAAA/38AAAAAd2zUCw2QAAAAAP9/AAAAALto1AuZkQAAAAD/fwAAAACDZdQLEZQAAAAA/38AAAAAC2PUC0WXAAAAAP9/AAAAAH9h1AsFmwAAAAD/fwAAAAD3YNQLCZ8AAAAA/38AAAAAf2HUCw6jAAAAAP9/AAAAAAtj1AvKpgAAAAD/fwAAAACDZdQLAqoAAAAA/38AAAAAu2jUC3qsAAAAAP9/AAAAAHds1AsGrgAAAAD/fwAAAAB7cNQLjq4AAAAA/38AAAAAf3TUCwauAAAAAP9/AAAAAD941At6rAAAAAD/fwAAAABze9QLAqoAAAAA/38AAAAA633UC8qmAAAAAP9/AAAAAHd/1AsOowAAAAD/fwAAAAD/f9QLCZ8AAAAA/38AAAAAd3/UCwWbAAAAAP9/AAAAAOt91AtFlwAAAAD/fwAAAABze9QLEZQAAAAA/38AAAAAd2zUCw2QAADw3gAAQ4QAAHdsLAcNkAAA8N4AAEOEAAB3bCwHDZAAAAAAAYAAAAAAe3AsB4WPAAAAAAGAAAAAAH90LAcNkAAAAAABgAAAAAA/eCwHmZEAAAAAAYAAAAAAc3ssBxGUAAAAAAGAAAAAAOt9LAdFlwAAAAABgAAAAAB3fywHBZsAAAAAAYAAAAAA/38sBwmfAAAAAAGAAAAAAHd/LAcOowAAAAABgAAAAADrfSwHyqYAAAAAAYAAAAAAc3ssBwKqAAAAAAGAAAAAAD94LAd6rAAAAAABgAAAAAB/dCwHBq4AAAAAAYAAAAAAe3AsB46uAAAAAAGAAAAAAHdsLAcGrgAAAAABgAAAAAC7aCwHeqwAAAAAAYAAAAAAg2UsBwKqAAAAAAGAAAAAAAtjLAfKpgAAAAABgAAAAAB/YSwHDqMAAAAAAYAAAAAA92AsBwmfAAAAAAGAAAAAAH9hLAcFmwAAAAABgAAAAAALYywHRZcAAAAAAYAAAAAAg2UsBxGUAAAAAAGAAAAAALtoLAeZkQAAAAABgAAAAABQ9YAJrPEAAEsXQoJA/gAATPbwCYjwAADQIEOFefAAACT3JAqI8QAAlSpEh7/8AAB09vAJpPIAANEiQ4XFCgAAlPZwCzTwAACvXnjvlqsAAHD3cAuE8QAAdGl58d24AAAk9yQKiPEAALJl8eFduAAATPbwCYjwAAAtW7Del6wAAMj2cAvw8gAANWp476JFAAB09vAJpPIAAHNmsN4iRQAAJPckCojxAAD3bvHhHDgAAHD3cAuE8QAAuXJ58ds2AACU9lAPNPAAAK9eiBCWqwAATPbUEIjwAAAtW1Ahl6wAACT3nBCI8QAAsmUPHl24AABw91APhPEAAHRphw7duAAAUPVEEazxAABLF759QP4AAHT21BCk8gAA0SK9esUKAAAk95wQiPEAAJUqvHi//AAATPbUEIjwAADQIL16efAAAMj2UA/w8gAANWqIEKJFAABw91APhPEAALlyhw7bNgAAJPecEIjxAAD3bg8eHDgAAHT21BCk8gAAc2ZQISJFAABA8IAJjPcAAMABQoJLFwAAZPHwCYT4AACHD0OF0CAAAGTwJApc+QAAQQNEh5UqAABE7/AJsPgAADv1Q4XRIgAAuPFwC9D4AABqVHjvr14AAGjwcAuo+QAAI0d58XRpAABk8CQKXPkAAKNH8eGyZQAAZPHwCYT4AABpU7DeLVsAAPzucAsE+QAAXrp47zVqAABE7/AJsPgAAN66sN5zZgAAZPAkClz5AADkx/Hh924AAGjwcAuo+QAAJcl58blyAABA8EQRjPcAAMABvn1LFwAARO/UELD4AAA79b160SIAAGTwnBBc+QAAQQO8eJUqAABk8dQQhPgAAIcPvXrQIAAA/O5QDwT5AABeuogQNWoAAGjwUA+o+QAAJcmHDrlyAABk8JwQXPkAAOTHDx73bgAARO/UELD4AADeulAhc2YAALjxUA/Q+AAAalSIEK9eAABk8dQQhPgAAGlTUCEtWwAAZPCcEFz5AACjRw8esmUAAGjwUA+o+QAAI0eHDnRpAABlmYAJbqIAAED+QoK16AAAQZjwCXKhAAB58EOFMN8AAEGZJAqaoAAAv/xEh2vVAABhmvAJSqEAAMUKQ4Uv3QAA7ZdwCyqhAACWq3jvUaEAAD2ZcAtOoAAA3bh58YyWAABBmSQKmqAAAF248eFOmgAAQZjwCXKhAACXrLDe06QAAKmacAv2oAAAokV478uVAABhmvAJSqEAACJFsN6NmQAAQZkkCpqgAAAcOPHhCZEAAD2ZcAtOoAAA2zZ58UeNAABlmUQRbqIAAED+vn216AAAYZrUEEqhAADFCr16L90AAEGZnBCaoAAAv/y8eGvVAABBmNQQcqEAAHnwvXow3wAAqZpQD/agAACiRYgQy5UAAD2ZUA9OoAAA2zaHDkeNAABBmZwQmqAAABw4Dx4JkQAAYZrUEEqhAAAiRVAhjZkAAO2XUA8qoQAAlquIEFGhAABBmNQQcqEAAJesUCHTpAAAQZmcEJqgAABduA8eTpoAAD2ZUA9OoAAA3biHDoyWAABVlIAJTqgAALXoQoLAAQAAWZPwCXKpAAAw30OFhw8AAIGSJApyqAAAa9VEh0EDAAAxk/AJUqcAAC/dQ4U79QAAEZNwC8apAABRoXjvalQAADWScAt2qAAAjJZ58SNHAACBkiQKcqgAAE6a8eGjRwAAWZPwCXKpAADTpLDeaVMAAN2ScAsKpwAAy5V47166AAAxk/AJUqcAAI2ZsN7eugAAgZIkCnKoAAAJkfHh5McAADWScAt2qAAAR4158SXJAABVlEQRTqgAALXovn3AAQAAMZPUEFKnAAAv3b16O/UAAIGSnBByqAAAa9W8eEEDAABZk9QQcqkAADDfvXqHDwAA3ZJQDwqnAADLlYgQXroAADWSUA92qAAAR42HDiXJAACBkpwQcqgAAAmRDx7kxwAAMZPUEFKnAACNmVAh3roAABGTUA/GqQAAUaGIEGpUAABZk9QQcqkAANOkUCFpUwAAgZKcEHKoAABOmg8eo0cAADWSUA92qAAAjJaHDiNHAAC84HQFx8oAAP77/HjUKQAA/qM0DaauAAD++/x41CkAAGqjzAzKrwAA/vv8eNQpAAAo4AwF68sAAP77/HjUKQAAKOAMBevLAABv3KVKsGEAAGqjzAzKrwAAb9ylSrBhAAD2orgLdrAAAG/cpUqwYQAAs9/4A5PMAABv3KVKsGEAALPf+AOTzAAAJsoAADp0AAD2orgLdrAAACbKAAA6dAAA0qJkCmKwAAAmygAAOnQAAI/foAKDzAAAJsoAADp0AACP36ACg8wAAKfMW7VtWgAA0qJkCmKwAACnzFu1bVoAAAqjUAmerwAAp8xbtW1aAADH34wBv8sAAKfMW7VtWgAAx9+MAb/LAACy4gSHDx4AAAqjUAmerwAAsuIEhw8eAACKo+QIcq4AALLiBIcPHgAASOAkAY/KAACy4gSHDx4AAEjgJAGPygAAAgQEhyzWAACKo+QIcq4AAAIEBIcs1gAAHqRQCU6tAAACBASHLNYAANzgjAFvyQAAAgQEhyzWAADc4IwBb8kAAJEjW7VQngAAHqRQCU6tAACRI1u1UJ4AAJKkZAqmrAAAkSNbtVCeAABQ4aACw8gAAJEjW7VQngAAUOGgAsPIAADaNQAAxosAAJKkZAqmrAAA2jUAAMaLAAC2pLgLtqwAANo1AADGiwAAdOH4A9PIAADaNQAAxosAAPaiuAt2sAAAh4zHDqbKAABqo8wMyq8AAIeMxw6mygAA/qM0DaauAACHjMcOpsoAAH6kzAx6rQAAh4zHDqbKAAC2pLgLtqwAAIeMxw6mygAAkqRkCqasAACHjMcOpsoAAB6kUAlOrQAAh4zHDqbKAACKo+QIcq4AAIeMxw6mygAACqNQCZ6vAACHjMcOpsoAANKiZApisAAAh4zHDqbKAAB04fgD08gAAFkzpUqTpQAAtqS4C7asAABZM6VKk6UAAH6kzAx6rQAAWTOlSpOlAAA84QwFl8kAAFkzpUqTpQAAPOEMBZfJAABOHfx48eEAAH6kzAx6rQAATh38ePHhAAD+ozQNpq4AAE4d/Hjx4QAAvOB0BcfKAABOHfx48eEAADzhDAWXyQAAeXM58Vo1AAC84HQFx8oAAHlzOfFaNQAAKOAMBevLAAB5cznxWjUAALPf+AOTzAAAeXM58Vo1AACP36ACg8wAAHlzOfFaNQAAx9+MAb/LAAB5cznxWjUAAEjgJAGPygAAeXM58Vo1AADc4IwBb8kAAHlzOfFaNQAAUOGgAsPIAAB5cznxWjUAAHTh+APTyAAAeXM58Vo1AACFjywHhY8AAAAAAAABgAAAhY/UC4WPAAAAAAAAAYAAAImT1AsNkAAAECEAAEOEAACJkywHDZAAABAhAABDhAAARZfUC5mRAAAgQAAACZEAAEWXLAeZkQAAIEAAAAmRAAB9mtQLEZQAAG1aAACTpQAAfZosBxGUAABtWgAAk6UAAPWc1AtFlwAA924AAOC/AAD1nCwHRZcAAPduAADgvwAAgZ7UCwWbAAC9ewAA8N4AAIGeLAcFmwAAvXsAAPDeAAAJn9QLCZ8AAP9/AAAAAAAACZ8sBwmfAAD/fwAAAAAAAIGe1AsOowAAvXsAABAhAACBniwHDqMAAL17AAAQIQAA9ZzUC8qmAAD3bgAAIEAAAPWcLAfKpgAA924AACBAAAB9mtQLAqoAAG1aAABtWgAAfZosBwKqAABtWgAAbVoAAEWX1At6rAAAIEAAAPduAABFlywHeqwAACBAAAD3bgAAiZPUCwauAAAQIQAAvXsAAImTLAcGrgAAECEAAL17AACFj9QLjq4AAAAAAAD/fwAAhY8sB46uAAAAAAAA/38AAIGL1AsGrgAA8N4AAL17AACBiywHBq4AAPDeAAC9ewAAwYfUC3qsAADgvwAA924AAMGHLAd6rAAA4L8AAPduAACNhNQLAqoAAJOlAABtWgAAjYQsBwKqAACTpQAAbVoAABWC1AvKpgAACZEAACBAAAAVgiwHyqYAAAmRAAAgQAAAiYDUCw6jAABDhAAAECEAAImALAcOowAAQ4QAABAhAAABgNQLCZ8AAAGAAAAAAAAAAYAsBwmfAAABgAAAAAAAAImA1AsFmwAAQ4QAAPDeAACJgCwHBZsAAEOEAADw3gAAFYLUC0WXAAAJkQAA4L8AABWCLAdFlwAACZEAAOC/AACNhNQLEZQAAJOlAACTpQAAjYQsBxGUAACTpQAAk6UAAMGH1AuZkQAA4L8AAAmRAADBhywHmZEAAOC/AAAJkQAARZfUC5mRAAAAAP9/AAAAAImT1AsNkAAAAAD/fwAAAACFj9QLhY8AAAAA/38AAAAAgYvUCw2QAAAAAP9/AAAAAMGH1AuZkQAAAAD/fwAAAACNhNQLEZQAAAAA/38AAAAAFYLUC0WXAAAAAP9/AAAAAImA1AsFmwAAAAD/fwAAAAABgNQLCZ8AAAAA/38AAAAAiYDUCw6jAAAAAP9/AAAAABWC1AvKpgAAAAD/fwAAAACNhNQLAqoAAAAA/38AAAAAwYfUC3qsAAAAAP9/AAAAAIGL1AsGrgAAAAD/fwAAAACFj9QLjq4AAAAA/38AAAAAiZPUCwauAAAAAP9/AAAAAEWX1At6rAAAAAD/fwAAAAB9mtQLAqoAAAAA/38AAAAA9ZzUC8qmAAAAAP9/AAAAAIGe1AsOowAAAAD/fwAAAAAJn9QLCZ8AAAAA/38AAAAAgZ7UCwWbAAAAAP9/AAAAAPWc1AtFlwAAAAD/fwAAAAB9mtQLEZQAAAAA/38AAAAAgYvUCw2QAADw3gAAQ4QAAIGLLAcNkAAA8N4AAEOEAACBiywHDZAAAAAAAYAAAAAAhY8sB4WPAAAAAAGAAAAAAImTLAcNkAAAAAABgAAAAABFlywHmZEAAAAAAYAAAAAAfZosBxGUAAAAAAGAAAAAAPWcLAdFlwAAAAABgAAAAACBniwHBZsAAAAAAYAAAAAACZ8sBwmfAAAAAAGAAAAAAIGeLAcOowAAAAABgAAAAAD1nCwHyqYAAAAAAYAAAAAAfZosBwKqAAAAAAGAAAAAAEWXLAd6rAAAAAABgAAAAACJkywHBq4AAAAAAYAAAAAAhY8sB46uAAAAAAGAAAAAAIGLLAcGrgAAAAABgAAAAADBhywHeqwAAAAAAYAAAAAAjYQsBwKqAAAAAAGAAAAAABWCLAfKpgAAAAABgAAAAACJgCwHDqMAAAAAAYAAAAAAAYAsBwmfAAAAAAGAAAAAAImALAcFmwAAAAABgAAAAAAVgiwHRZcAAAAAAYAAAAAAjYQsBxGUAAAAAAGAAAAAAMGHLAeZkQAAAAABgAAAAABA8IAJdAgAAMABQoK16AAARO/wCVAHAAA79UOFL90AAGTwJAqkBgAAQQNEh2vVAABk8fAJfAcAAIcPQ4Uw3wAA/O5wC/wGAABeunjvy5UAAGjwcAtYBgAAJcl58UeNAABk8CQKpAYAAOTH8eEJkQAARO/wCVAHAADeurDejZkAALjxcAswBwAAalR471GhAABk8fAJfAcAAGlTsN7TpAAAZPAkCqQGAACjR/HhTpoAAGjwcAtYBgAAI0d58YyWAAD87lAP/AYAAF66iBDLlQAARO/UEFAHAADeulAhjZkAAGTwnBCkBgAA5McPHgmRAABo8FAPWAYAACXJhw5HjQAAQPBEEXQIAADAAb59tegAAGTx1BB8BwAAhw+9ejDfAABk8JwQpAYAAEEDvHhr1QAARO/UEFAHAAA79b16L90AALjxUA8wBwAAalSIEFGhAABo8FAPWAYAACNHhw6MlgAAZPCcEKQGAACjRw8eTpoAAGTx1BB8BwAAaVNQIdOkAABQ9YAJVA4AAEsXQoLAAQAAdPbwCVwNAADRIkOFO/UAACT3JAp4DgAAlSpEh0EDAABM9vAJeA8AANAgQ4WHDwAAyPZwCxANAAA1anjvXroAAHD3cAt8DgAAuXJ58SXJAAAk9yQKeA4AAPdu8eHkxwAAdPbwCVwNAABzZrDe3roAAJT2cAvMDwAAr15472pUAABM9vAJeA8AAC1bsN5pUwAAJPckCngOAACyZfHho0cAAHD3cAt8DgAAdGl58SNHAABQ9UQRVA4AAEsXvn3AAQAATPbUEHgPAADQIL16hw8AACT3nBB4DgAAlSq8eEEDAAB09tQQXA0AANEivXo79QAAlPZQD8wPAACvXogQalQAAHD3UA98DgAAdGmHDiNHAAAk95wQeA4AALJlDx6jRwAATPbUEHgPAAAtW1AhaVMAAMj2UA8QDQAANWqIEF66AAB09tQQXA0AAHNmUCHeugAAJPecEHgOAAD3bg8e5McAAHD3UA98DgAAuXKHDiXJAABVlIAJslcAALXoQoJA/gAAMZPwCa5YAAAv3UOFxQoAAIGSJAqOVwAAa9VEh7/8AABZk/AJjlYAADDfQ4V58AAA3ZJwC/ZYAADLlXjvokUAADWScAuKVwAAR4158ds2AACBkiQKjlcAAAmR8eEcOAAAMZPwCa5YAACNmbDeIkUAABGTcAs6VgAAUaF475arAABZk/AJjlYAANOksN6XrAAAgZIkCo5XAABOmvHhXbgAADWScAuKVwAAjJZ58d24AABVlEQRslcAALXovn1A/gAAWZPUEI5WAAAw3716efAAAIGSnBCOVwAAa9W8eL/8AAAxk9QQrlgAAC/dvXrFCgAAEZNQDzpWAABRoYgQlqsAADWSUA+KVwAAjJaHDt24AACBkpwQjlcAAE6aDx5duAAAWZPUEI5WAADTpFAhl6wAAN2SUA/2WAAAy5WIEKJFAAAxk9QQrlgAAI2ZUCEiRQAAgZKcEI5XAAAJkQ8eHDgAADWSUA+KVwAAR42HDts2AABlmYAJkl0AAED+QoJLFwAAYZrwCbZeAADFCkOF0SIAAEGZJApmXwAAv/xEh5UqAABBmPAJjl4AAHnwQ4XQIAAAqZpwCwpfAACiRXjvNWoAAD2ZcAuyXwAA2zZ58blyAABBmSQKZl8AABw48eH3bgAAYZrwCbZeAAAiRbDec2YAAO2XcAvWXgAAlqt4769eAABBmPAJjl4AAJessN4tWwAAQZkkCmZfAABduPHhsmUAAD2ZcAuyXwAA3bh58XRpAABlmUQRkl0AAED+vn1LFwAAQZjUEI5eAAB58L160CAAAEGZnBBmXwAAv/y8eJUqAABhmtQQtl4AAMUKvXrRIgAA7ZdQD9ZeAACWq4gQr14AAD2ZUA+yXwAA3biHDnRpAABBmZwQZl8AAF24Dx6yZQAAQZjUEI5eAACXrFAhLVsAAKmaUA8KXwAAokWIEDVqAABhmtQQtl4AACJFUCFzZgAAQZmcEGZfAAAcOA8e924AAD2ZUA+yXwAA2zaHDrlyAAC84HQFOTUAAE4d/HgPHgAA/qM0DVpRAABOHfx4Dx4AAH6kzAyGUgAATh38eA8eAAA84QwFaTYAAE4d/HgPHgAAPOEMBWk2AABZM6VKbVoAAH6kzAyGUgAAWTOlSm1aAAC2pLgLSlMAAFkzpUptWgAAdOH4Ay03AABZM6VKbVoAAHTh+AMtNwAA2jUAADp0AAC2pLgLSlMAANo1AAA6dAAAkqRkClpTAADaNQAAOnQAAFDhoAI9NwAA2jUAADp0AABQ4aACPTcAAJEjW7WwYQAAkqRkClpTAACRI1u1sGEAAB6kUAmyUgAAkSNbtbBhAADc4IwBkTYAAJEjW7WwYQAA3OCMAZE2AAACBASH1CkAAB6kUAmyUgAAAgQEh9QpAACKo+QIjlEAAAIEBIfUKQAASOAkAXE1AAACBASH1CkAAEjgJAFxNQAAsuIEh/HhAACKo+QIjlEAALLiBIfx4QAACqNQCWJQAACy4gSH8eEAAMffjAFBNAAAsuIEh/HhAADH34wBQTQAAKfMW7WTpQAACqNQCWJQAACnzFu1k6UAANKiZAqeTwAAp8xbtZOlAACP36ACfTMAAKfMW7WTpQAAj9+gAn0zAAAmygAAxosAANKiZAqeTwAAJsoAAMaLAAD2orgLik8AACbKAADGiwAAs9/4A20zAAAmygAAxosAALakuAtKUwAAh4zHDlo1AAB+pMwMhlIAAIeMxw5aNQAA/qM0DVpRAACHjMcOWjUAAGqjzAw2UAAAh4zHDlo1AAD2orgLik8AAIeMxw5aNQAA0qJkCp5PAACHjMcOWjUAAAqjUAliUAAAh4zHDlo1AACKo+QIjlEAAIeMxw5aNQAAHqRQCbJSAACHjMcOWjUAAJKkZApaUwAAh4zHDlo1AACz3/gDbTMAAG/cpUpQngAA9qK4C4pPAABv3KVKUJ4AAGqjzAw2UAAAb9ylSlCeAAAo4AwFFTQAAG/cpUpQngAAKOAMBRU0AAD++/x4LNYAAGqjzAw2UAAA/vv8eCzWAAD+ozQNWlEAAP77/Hgs1gAAvOB0BTk1AAD++/x4LNYAACjgDAUVNAAAeXM58abKAAC84HQFOTUAAHlzOfGmygAAPOEMBWk2AAB5cznxpsoAAHTh+AMtNwAAeXM58abKAABQ4aACPTcAAHlzOfGmygAA3OCMAZE2AAB5cznxpsoAAEjgJAFxNQAAeXM58abKAADH34wBQTQAAHlzOfGmygAAj9+gAn0zAAB5cznxpsoAALPf+ANtMwAAeXM58abKAACFjywHclEAAAAAAAABgAAAhY/UC3JRAAAAAAAAAYAAAImT1Av6UQAAECEAAEOEAACJkywH+lEAABAhAABDhAAARZfUC4ZTAAAgQAAACZEAAEWXLAeGUwAAIEAAAAmRAAB9mtQL/lUAAG1aAACTpQAAfZosB/5VAABtWgAAk6UAAPWc1As2WQAA924AAOC/AAD1nCwHNlkAAPduAADgvwAAgZ7UC/JcAAC9ewAA8N4AAIGeLAfyXAAAvXsAAPDeAAAJn9QL92AAAP9/AAAAAAAACZ8sB/dgAAD/fwAAAAAAAIGe1Av7ZAAAvXsAABAhAACBniwH+2QAAL17AAAQIQAA9ZzUC7toAAD3bgAAIEAAAPWcLAe7aAAA924AACBAAAB9mtQL72sAAG1aAABtWgAAfZosB+9rAABtWgAAbVoAAEWX1AtnbgAAIEAAAPduAABFlywHZ24AACBAAAD3bgAAiZPUC/NvAAAQIQAAvXsAAImTLAfzbwAAECEAAL17AACFj9QLe3AAAAAAAAD/fwAAhY8sB3twAAAAAAAA/38AAIGL1AvzbwAA8N4AAL17AACBiywH828AAPDeAAC9ewAAwYfUC2duAADgvwAA924AAMGHLAdnbgAA4L8AAPduAACNhNQL72sAAJOlAABtWgAAjYQsB+9rAACTpQAAbVoAABWC1Au7aAAACZEAACBAAAAVgiwHu2gAAAmRAAAgQAAAiYDUC/tkAABDhAAAECEAAImALAf7ZAAAQ4QAABAhAAABgNQL92AAAAGAAAAAAAAAAYAsB/dgAAABgAAAAAAAAImA1AvyXAAAQ4QAAPDeAACJgCwH8lwAAEOEAADw3gAAFYLUCzZZAAAJkQAA4L8AABWCLAc2WQAACZEAAOC/AACNhNQL/lUAAJOlAACTpQAAjYQsB/5VAACTpQAAk6UAAMGH1AuGUwAA4L8AAAmRAADBhywHhlMAAOC/AAAJkQAARZfUC4ZTAAAAAP9/AAAAAImT1Av6UQAAAAD/fwAAAACFj9QLclEAAAAA/38AAAAAgYvUC/pRAAAAAP9/AAAAAMGH1AuGUwAAAAD/fwAAAACNhNQL/lUAAAAA/38AAAAAFYLUCzZZAAAAAP9/AAAAAImA1AvyXAAAAAD/fwAAAAABgNQL92AAAAAA/38AAAAAiYDUC/tkAAAAAP9/AAAAABWC1Au7aAAAAAD/fwAAAACNhNQL72sAAAAA/38AAAAAwYfUC2duAAAAAP9/AAAAAIGL1AvzbwAAAAD/fwAAAACFj9QLe3AAAAAA/38AAAAAiZPUC/NvAAAAAP9/AAAAAEWX1AtnbgAAAAD/fwAAAAB9mtQL72sAAAAA/38AAAAA9ZzUC7toAAAAAP9/AAAAAIGe1Av7ZAAAAAD/fwAAAAAJn9QL92AAAAAA/38AAAAAgZ7UC/JcAAAAAP9/AAAAAPWc1As2WQAAAAD/fwAAAAB9mtQL/lUAAAAA/38AAAAAgYvUC/pRAADw3gAAQ4QAAIGLLAf6UQAA8N4AAEOEAACBiywH+lEAAAAAAYAAAAAAhY8sB3JRAAAAAAGAAAAAAImTLAf6UQAAAAABgAAAAABFlywHhlMAAAAAAYAAAAAAfZosB/5VAAAAAAGAAAAAAPWcLAc2WQAAAAABgAAAAACBniwH8lwAAAAAAYAAAAAACZ8sB/dgAAAAAAGAAAAAAIGeLAf7ZAAAAAABgAAAAAD1nCwHu2gAAAAAAYAAAAAAfZosB+9rAAAAAAGAAAAAAEWXLAdnbgAAAAABgAAAAACJkywH828AAAAAAYAAAAAAhY8sB3twAAAAAAGAAAAAAIGLLAfzbwAAAAABgAAAAADBhywHZ24AAAAAAYAAAAAAjYQsB+9rAAAAAAGAAAAAABWCLAe7aAAAAAABgAAAAACJgCwH+2QAAAAAAYAAAAAAAYAsB/dgAAAAAAGAAAAAAImALAfyXAAAAAABgAAAAAAVgiwHNlkAAAAAAYAAAAAAjYQsB/5VAAAAAAGAAAAAAMGHLAeGUwAAAAABgAAAAACwCoAJVA4AALXoQoLAAQAAtAnwCXgPAAAw30OFhw8AANwIJAp4DgAAa9VEh0EDAACMCfAJXA0AAC/dQ4U79QAAbAlwC8wPAABRoXjvalQAAJAIcAt8DgAAjJZ58SNHAADcCCQKeA4AAE6a8eGjRwAAtAnwCXgPAADTpLDeaVMAADgJcAsQDQAAy5V47166AACMCfAJXA0AAI2ZsN7eugAA3AgkCngOAAAJkfHh5McAAJAIcAt8DgAAR4158SXJAABsCVAPzA8AAFGhiBBqVAAAtAnUEHgPAADTpFAhaVMAANwInBB4DgAATpoPHqNHAACQCFAPfA4AAIyWhw4jRwAAsApEEVQOAAC16L59wAEAAIwJ1BBcDQAAL929ejv1AADcCJwQeA4AAGvVvHhBAwAAtAnUEHgPAAAw3716hw8AADgJUA8QDQAAy5WIEF66AACQCFAPfA4AAEeNhw4lyQAA3AicEHgOAAAJkQ8e5McAAIwJ1BBcDQAAjZlQId66AADAD4AJdAgAAED+QoK16AAAnA7wCXwHAAB58EOFMN8AAJwPJAqkBgAAv/xEh2vVAAC8EPAJUAcAAMUKQ4Uv3QAASA5wCzAHAACWq3jvUaEAAJgPcAtYBgAA3bh58YyWAACcDyQKpAYAAF248eFOmgAAnA7wCXwHAACXrLDe06QAAAQRcAv8BgAAokV478uVAAC8EPAJUAcAACJFsN6NmQAAnA8kCqQGAAAcOPHhCZEAAJgPcAtYBgAA2zZ58UeNAADAD0QRdAgAAED+vn216AAAvBDUEFAHAADFCr16L90AAJwPnBCkBgAAv/y8eGvVAACcDtQQfAcAAHnwvXow3wAABBFQD/wGAACiRYgQy5UAAJgPUA9YBgAA2zaHDkeNAACcD5wQpAYAABw4Dx4JkQAAvBDUEFAHAAAiRVAhjZkAAEgOUA8wBwAAlquIEFGhAACcDtQQfAcAAJesUCHTpAAAnA+cEKQGAABduA8eTpoAAJgPUA9YBgAA3biHDoyWAACbZoAJkl0AAMABQoJLFwAAv2fwCY5eAACHD0OF0CAAAL9mJApmXwAAQQNEh5UqAACfZfAJtl4AADv1Q4XRIgAAE2hwC9ZeAABqVHjvr14AAMNmcAuyXwAAI0d58XRpAAC/ZiQKZl8AAKNH8eGyZQAAv2fwCY5eAABpU7DeLVsAAFdlcAsKXwAAXrp47zVqAACfZfAJtl4AAN66sN5zZgAAv2YkCmZfAADkx/Hh924AAMNmcAuyXwAAJcl58blyAACbZkQRkl0AAMABvn1LFwAAn2XUELZeAAA79b160SIAAL9mnBBmXwAAQQO8eJUqAAC/Z9QQjl4AAIcPvXrQIAAAV2VQDwpfAABeuogQNWoAAMNmUA+yXwAAJcmHDrlyAAC/ZpwQZl8AAOTHDx73bgAAn2XUELZeAADeulAhc2YAABNoUA/WXgAAalSIEK9eAAC/Z9QQjl4AAGlTUCEtWwAAv2acEGZfAACjRw8esmUAAMNmUA+yXwAAI0eHDnRpAACra4AJslcAAEsXQoJA/gAAp2zwCY5WAADQIEOFefAAAH9tJAqOVwAAlSpEh7/8AADPbPAJrlgAANEiQ4XFCgAA72xwCzpWAACvXnjvlqsAAMttcAuKVwAAdGl58d24AAB/bSQKjlcAALJl8eFduAAAp2zwCY5WAAAtW7Del6wAACNtcAv2WAAANWp476JFAADPbPAJrlgAAHNmsN4iRQAAf20kCo5XAAD3bvHhHDgAAMttcAuKVwAAuXJ58ds2AACra0QRslcAAEsXvn1A/gAAz2zUEK5YAADRIr16xQoAAH9tnBCOVwAAlSq8eL/8AACnbNQQjlYAANAgvXp58AAAI21QD/ZYAAA1aogQokUAAMttUA+KVwAAuXKHDts2AAB/bZwQjlcAAPduDx4cOAAAz2zUEK5YAABzZlAhIkUAAO9sUA86VgAAr16IEJarAACnbNQQjlYAAC1bUCGXrAAAf22cEI5XAACyZQ8eXbgAAMttUA+KVwAAdGmHDt24AABEH3QFOTUAAAIE/Hgs1gAAAlw0DVpRAAACBPx4LNYAAJZczAw2UAAAAgT8eCzWAADYHwwFFTQAAAIE/Hgs1gAA2B8MBRU0AACRI6VKUJ4AAJZczAw2UAAAkSOlSlCeAAAKXbgLik8AAJEjpUpQngAATSD4A20zAACRI6VKUJ4AAE0g+ANtMwAA2jUAAMaLAAAKXbgLik8AANo1AADGiwAALl1kCp5PAADaNQAAxosAAHEgoAJ9MwAA2jUAAMaLAABxIKACfTMAAFkzW7WTpQAALl1kCp5PAABZM1u1k6UAAPZcUAliUAAAWTNbtZOlAAA5IIwBQTQAAFkzW7WTpQAAOSCMAUE0AABOHQSH8eEAAPZcUAliUAAATh0Eh/HhAAB2XOQIjlEAAE4dBIfx4QAAuB8kAXE1AABOHQSH8eEAALgfJAFxNQAA/vsEh9QpAAB2XOQIjlEAAP77BIfUKQAA4ltQCbJSAAD++wSH1CkAACQfjAGRNgAA/vsEh9QpAAAkH4wBkTYAAG/cW7WwYQAA4ltQCbJSAABv3Fu1sGEAAG5bZApaUwAAb9xbtbBhAACwHqACPTcAAG/cW7WwYQAAsB6gAj03AAAmygAAOnQAAG5bZApaUwAAJsoAADp0AABKW7gLSlMAACbKAAA6dAAAjB74Ay03AAAmygAAOnQAAApduAuKTwAAeXPHDlo1AACWXMwMNlAAAHlzxw5aNQAAAlw0DVpRAAB5c8cOWjUAAIJbzAyGUgAAeXPHDlo1AABKW7gLSlMAAHlzxw5aNQAAbltkClpTAAB5c8cOWjUAAOJbUAmyUgAAeXPHDlo1AAB2XOQIjlEAAHlzxw5aNQAA9lxQCWJQAAB5c8cOWjUAAC5dZAqeTwAAeXPHDlo1AACMHvgDLTcAAKfMpUptWgAASlu4C0pTAACnzKVKbVoAAIJbzAyGUgAAp8ylSm1aAADEHgwFaTYAAKfMpUptWgAAxB4MBWk2AACy4vx4Dx4AAIJbzAyGUgAAsuL8eA8eAAACXDQNWlEAALLi/HgPHgAARB90BTk1AACy4vx4Dx4AAMQeDAVpNgAAh4w58abKAABEH3QFOTUAAIeMOfGmygAA2B8MBRU0AACHjDnxpsoAAE0g+ANtMwAAh4w58abKAABxIKACfTMAAIeMOfGmygAAOSCMAUE0AACHjDnxpsoAALgfJAFxNQAAh4w58abKAAAkH4wBkTYAAIeMOfGmygAAsB6gAj03AACHjDnxpsoAAIwe+AMtNwAAh4w58abKAAB7cCwHclEAAAAAAAABgAAAe3DUC3JRAAAAAAAAAYAAAH901Av6UQAAECEAAEOEAAB/dCwH+lEAABAhAABDhAAAP3jUC4ZTAAAgQAAACZEAAD94LAeGUwAAIEAAAAmRAABze9QL/lUAAG1aAACTpQAAc3ssB/5VAABtWgAAk6UAAOt91As2WQAA924AAOC/AADrfSwHNlkAAPduAADgvwAAd3/UC/JcAAC9ewAA8N4AAHd/LAfyXAAAvXsAAPDeAAD/f9QL92AAAP9/AAAAAAAA/38sB/dgAAD/fwAAAAAAAHd/1Av7ZAAAvXsAABAhAAB3fywH+2QAAL17AAAQIQAA633UC7toAAD3bgAAIEAAAOt9LAe7aAAA924AACBAAABze9QL72sAAG1aAABtWgAAc3ssB+9rAABtWgAAbVoAAD941AtnbgAAIEAAAPduAAA/eCwHZ24AACBAAAD3bgAAf3TUC/NvAAAQIQAAvXsAAH90LAfzbwAAECEAAL17AAB7cNQLe3AAAAAAAAD/fwAAe3AsB3twAAAAAAAA/38AAHds1AvzbwAA8N4AAL17AAB3bCwH828AAPDeAAC9ewAAu2jUC2duAADgvwAA924AALtoLAdnbgAA4L8AAPduAACDZdQL72sAAJOlAABtWgAAg2UsB+9rAACTpQAAbVoAAAtj1Au7aAAACZEAACBAAAALYywHu2gAAAmRAAAgQAAAf2HUC/tkAABDhAAAECEAAH9hLAf7ZAAAQ4QAABAhAAD3YNQL92AAAAGAAAAAAAAA92AsB/dgAAABgAAAAAAAAH9h1AvyXAAAQ4QAAPDeAAB/YSwH8lwAAEOEAADw3gAAC2PUCzZZAAAJkQAA4L8AAAtjLAc2WQAACZEAAOC/AACDZdQL/lUAAJOlAACTpQAAg2UsB/5VAACTpQAAk6UAALto1AuGUwAA4L8AAAmRAAC7aCwHhlMAAOC/AAAJkQAAP3jUC4ZTAAAAAP9/AAAAAH901Av6UQAAAAD/fwAAAAB7cNQLclEAAAAA/38AAAAAd2zUC/pRAAAAAP9/AAAAALto1AuGUwAAAAD/fwAAAACDZdQL/lUAAAAA/38AAAAAC2PUCzZZAAAAAP9/AAAAAH9h1AvyXAAAAAD/fwAAAAD3YNQL92AAAAAA/38AAAAAf2HUC/tkAAAAAP9/AAAAAAtj1Au7aAAAAAD/fwAAAACDZdQL72sAAAAA/38AAAAAu2jUC2duAAAAAP9/AAAAAHds1AvzbwAAAAD/fwAAAAB7cNQLe3AAAAAA/38AAAAAf3TUC/NvAAAAAP9/AAAAAD941AtnbgAAAAD/fwAAAABze9QL72sAAAAA/38AAAAA633UC7toAAAAAP9/AAAAAHd/1Av7ZAAAAAD/fwAAAAD/f9QL92AAAAAA/38AAAAAd3/UC/JcAAAAAP9/AAAAAOt91As2WQAAAAD/fwAAAABze9QL/lUAAAAA/38AAAAAd2zUC/pRAADw3gAAQ4QAAHdsLAf6UQAA8N4AAEOEAAB3bCwH+lEAAAAAAYAAAAAAe3AsB3JRAAAAAAGAAAAAAH90LAf6UQAAAAABgAAAAAA/eCwHhlMAAAAAAYAAAAAAc3ssB/5VAAAAAAGAAAAAAOt9LAc2WQAAAAABgAAAAAB3fywH8lwAAAAAAYAAAAAA/38sB/dgAAAAAAGAAAAAAHd/LAf7ZAAAAAABgAAAAADrfSwHu2gAAAAAAYAAAAAAc3ssB+9rAAAAAAGAAAAAAD94LAdnbgAAAAABgAAAAAB/dCwH828AAAAAAYAAAAAAe3AsB3twAAAAAAGAAAAAAHdsLAfzbwAAAAABgAAAAAC7aCwHZ24AAAAAAYAAAAAAg2UsB+9rAAAAAAGAAAAAAAtjLAe7aAAAAAABgAAAAAB/YSwH+2QAAAAAAYAAAAAA92AsB/dgAAAAAAGAAAAAAH9hLAfyXAAAAAABgAAAAAALYywHNlkAAAAAAYAAAAAAg2UsB/5VAAAAAAGAAAAAALtoLAeGUwAAAAABgAAAAADnz6vd8kEAAAAA/38AAAAA58+r3fPBAAAAAP9/AAAAAIvOT93zwQAA4L/3bgAAAACLzk/d8kEAAOC/924AAAAAj81P3PPBAAAJkSBAAAAAAI/NT9zyQQAACZEgQAAAAAAvzffa88EAAAGAAAAAAAAAL8332vJBAAABgAAAAAAAAI/Nm9nzwQAACZHgvwAAAACPzZvZ8kEAAAmR4L8AAAAAi86b2PPBAADgvwmRAAAAAIvOm9jyQQAA4L8JkQAAAADnzz/Y88EAAAAAAYAAAAAA588/2PJBAAAAAAGAAAAAAEPRm9jzwQAAIEAJkQAAAABD0ZvY8kEAACBACZEAAAAAQ9Kb2fPBAAD3buC/AAAAAEPSm9nyQQAA927gvwAAAACf0vfa88EAAP9/AAAAAAAAn9L32vJBAAD/fwAAAAAAAEPST9zzwQAA924gQAAAAABD0k/c8kEAAPduIEAAAAAAj81P3PPBAAAAAAAAAYAAAIvOT93zwQAAAAAAAAGAAADnz6vd88EAAAAAAAABgAAAQ9FP3fPBAAAAAAAAAYAAAEPST9zzwQAAAAAAAAGAAACf0vfa88EAAAAAAAABgAAAQ9Kb2fPBAAAAAAAAAYAAAEPRm9jzwQAAAAAAAAGAAADnzz/Y88EAAAAAAAABgAAAi86b2PPBAAAAAAAAAYAAAI/Nm9nzwQAAAAAAAAGAAAAvzffa88EAAAAAAAABgAAAQ9FP3fPBAAAgQPduAAAAAEPRT93yQQAAIED3bgAAAABD0U/d8kEAAAAAAAD/fwAA58+r3fJBAAAAAAAA/38AAIvOT93yQQAAAAAAAP9/AACPzU/c8kEAAAAAAAD/fwAAL8332vJBAAAAAAAA/38AAI/Nm9nyQQAAAAAAAP9/AACLzpvY8kEAAAAAAAD/fwAA588/2PJBAAAAAAAA/38AAEPRm9jyQQAAAAAAAP9/AABD0pvZ8kEAAAAAAAD/fwAAn9L32vJBAAAAAAAA/38AAEPST9zyQQAAAAAAAP9/AACU42gEySYAAMuUnDmTJwAA280P3MkmAADLlJw5kycAAD/O29spKAAAy5ScOZMnAAD44zAEKSgAAMuUnDmTJwAA+OMwBCkoAADfvZEjc2cAAD/O29spKAAA372RI3NnAABHz0vbASkAAN+9kSNzZwAAAOWkAwEpAADfvZEjc2cAAADlpAMBKQAAAAAAAP9/AABHz0vbASkAAAAAAAD/fwAAi9Cf2gEpAAAAAAAA/38AAETm9AIBKQAAAAAAAP9/AABE5vQCASkAACFCb9xzZwAAi9Cf2gEpAAAhQm/cc2cAAI/RD9opKAAAIUJv3HNnAABI52gCKSgAACFCb9xzZwAASOdoAikoAAA1a2TGkycAAI/RD9opKAAANWtkxpMnAADz0dvZySYAADVrZMaTJwAArOcwAskmAAA1a2TGkycAAKznMALJJgAANWtkxm3YAADz0dvZySYAADVrZMZt2AAAj9EP2m0lAAA1a2TGbdgAAEjnaAJtJQAANWtkxm3YAABI52gCbSUAACFCb9yNmAAAj9EP2m0lAAAhQm/cjZgAAIvQn9qRJAAAIUJv3I2YAABE5vQCkSQAACFCb9yNmAAAROb0ApEkAAAAAAAAAYAAAIvQn9qRJAAAAAAAAAGAAABHz0vbkSQAAAAAAAABgAAAAOWkA5EkAAAAAAAAAYAAAEfPS9sBKQAAYsNIjwAAAAA/ztvbKSgAAGLDSI8AAAAA280P3MkmAABiw0iPAAAAAD/O29ttJQAAYsNIjwAAAABHz0vbkSQAAGLDSI8AAAAAi9Cf2pEkAABiw0iPAAAAAI/RD9ptJQAAYsNIjwAAAADz0dvZySYAAGLDSI8AAAAAj9EP2ikoAABiw0iPAAAAAIvQn9oBKQAAYsNIjwAAAAAA5aQDkSQAAN+9kSONmAAAR89L25EkAADfvZEjjZgAAD/O29ttJQAA372RI42YAAD44zAEbSUAAN+9kSONmAAA+OMwBG0lAADLlJw5bdgAAD/O29ttJQAAy5ScOW3YAADbzQ/cySYAAMuUnDlt2AAAlONoBMkmAADLlJw5bdgAAPjjMARtJQAAnjy4cAAAAACU42gEySYAAJ48uHAAAAAA+OMwBCkoAACePLhwAAAAAADlpAMBKQAAnjy4cAAAAABE5vQCASkAAJ48uHAAAAAASOdoAikoAACePLhwAAAAAKznMALJJgAAnjy4cAAAAABI52gCbSUAAJ48uHAAAAAAROb0ApEkAACePLhwAAAAAADlpAORJAAAnjy4cAAAAACU42gEF90AAMuUnDmTJwAA280P3BfdAADLlJw5kycAAD/O29t33gAAy5ScOZMnAAD44zAEd94AAMuUnDmTJwAA+OMwBHfeAADfvZEjc2cAAD/O29t33gAA372RI3NnAABHz0vbT98AAN+9kSNzZwAAAOWkA0/fAADfvZEjc2cAAADlpANP3wAAAAAAAP9/AABHz0vbT98AAAAAAAD/fwAAi9Cf2k/fAAAAAAAA/38AAETm9AJP3wAAAAAAAP9/AABE5vQCT98AACFCb9xzZwAAi9Cf2k/fAAAhQm/cc2cAAI/RD9p33gAAIUJv3HNnAABI52gCd94AACFCb9xzZwAASOdoAnfeAAA1a2TGkycAAI/RD9p33gAANWtkxpMnAADz0dvZF90AADVrZMaTJwAArOcwAhfdAAA1a2TGkycAAKznMAIX3QAANWtkxm3YAADz0dvZF90AADVrZMZt2AAAj9EP2rvbAAA1a2TGbdgAAEjnaAK72wAANWtkxm3YAABI52gCu9sAACFCb9yNmAAAj9EP2rvbAAAhQm/cjZgAAIvQn9rf2gAAIUJv3I2YAABE5vQC39oAACFCb9yNmAAAROb0At/aAAAAAAAAAYAAAIvQn9rf2gAAAAAAAAGAAABHz0vb39oAAAAAAAABgAAAAOWkA9/aAAAAAAAAAYAAAEfPS9tP3wAAYsNIjwAAAAA/ztvbd94AAGLDSI8AAAAA280P3BfdAABiw0iPAAAAAD/O29u72wAAYsNIjwAAAABHz0vb39oAAGLDSI8AAAAAi9Cf2t/aAABiw0iPAAAAAI/RD9q72wAAYsNIjwAAAADz0dvZF90AAGLDSI8AAAAAj9EP2nfeAABiw0iPAAAAAIvQn9pP3wAAYsNIjwAAAAAA5aQD39oAAN+9kSONmAAAR89L29/aAADfvZEjjZgAAD/O29u72wAA372RI42YAAD44zAEu9sAAN+9kSONmAAA+OMwBLvbAADLlJw5bdgAAD/O29u72wAAy5ScOW3YAADbzQ/cF90AAMuUnDlt2AAAlONoBBfdAADLlJw5bdgAAPjjMAS72wAAnjy4cAAAAACU42gEF90AAJ48uHAAAAAA+OMwBHfeAACePLhwAAAAAADlpANP3wAAnjy4cAAAAABE5vQCT98AAJ48uHAAAAAASOdoAnfeAACePLhwAAAAAKznMAIX3QAAnjy4cAAAAABI52gCu9sAAJ48uHAAAAAAROb0At/aAACePLhwAAAAAADlpAPf2gAAnjy4cAAAAAAZMKvd8kEAAAAA/38AAAAAGTCr3fPBAAAAAP9/AAAAAL0uT93zwQAA4L/3bgAAAAC9Lk/d8kEAAOC/924AAAAAvS1P3PPBAAAJkSBAAAAAAL0tT9zyQQAACZEgQAAAAABhLffa88EAAAGAAAAAAAAAYS332vJBAAABgAAAAAAAAL0tm9nzwQAACZHgvwAAAAC9LZvZ8kEAAAmR4L8AAAAAvS6b2PPBAADgvwmRAAAAAL0um9jyQQAA4L8JkQAAAAAZMD/Y88EAAAAAAYAAAAAAGTA/2PJBAAAAAAGAAAAAAHUxm9jzwQAAIEAJkQAAAAB1MZvY8kEAACBACZEAAAAAcTKb2fPBAAD3buC/AAAAAHEym9nyQQAA927gvwAAAADRMvfa88EAAP9/AAAAAAAA0TL32vJBAAD/fwAAAAAAAHEyT9zzwQAA924gQAAAAABxMk/c8kEAAPduIEAAAAAAvS1P3PPBAAAAAAAAAYAAAL0uT93zwQAAAAAAAAGAAAAZMKvd88EAAAAAAAABgAAAdTFP3fPBAAAAAAAAAYAAAHEyT9zzwQAAAAAAAAGAAADRMvfa88EAAAAAAAABgAAAcTKb2fPBAAAAAAAAAYAAAHUxm9jzwQAAAAAAAAGAAAAZMD/Y88EAAAAAAAABgAAAvS6b2PPBAAAAAAAAAYAAAL0tm9nzwQAAAAAAAAGAAABhLffa88EAAAAAAAABgAAAdTFP3fPBAAAgQPduAAAAAHUxT93yQQAAIED3bgAAAAB1MU/d8kEAAAAAAAD/fwAAGTCr3fJBAAAAAAAA/38AAL0uT93yQQAAAAAAAP9/AAC9LU/c8kEAAAAAAAD/fwAAYS332vJBAAAAAAAA/38AAL0tm9nyQQAAAAAAAP9/AAC9LpvY8kEAAAAAAAD/fwAAGTA/2PJBAAAAAAAA/38AAHUxm9jyQQAAAAAAAP9/AABxMpvZ8kEAAAAAAAD/fwAA0TL32vJBAAAAAAAA/38AAHEyT9zyQQAAAAAAAP9/AABsHGgEySYAADVrnDlt2AAAJTIP3MkmAAA1a5w5bdgAAMEx29ttJQAANWucOW3YAAAIHDAEbSUAADVrnDlt2AAACBwwBG0lAAAhQpEjjZgAAMEx29ttJQAAIUKRI42YAAC5MEvbkSQAACFCkSONmAAAABukA5EkAAAhQpEjjZgAAAAbpAORJAAAAAAAAAGAAAC5MEvbkSQAAAAAAAABgAAAdS+f2pEkAAAAAAAAAYAAALwZ9AKRJAAAAAAAAAGAAAC8GfQCkSQAAN+9b9yNmAAAdS+f2pEkAADfvW/cjZgAAHEuD9ptJQAA371v3I2YAAC4GGgCbSUAAN+9b9yNmAAAuBhoAm0lAADLlGTGbdgAAHEuD9ptJQAAy5Rkxm3YAAANLtvZySYAAMuUZMZt2AAAVBgwAskmAADLlGTGbdgAAFQYMALJJgAAy5RkxpMnAAANLtvZySYAAMuUZMaTJwAAcS4P2ikoAADLlGTGkycAALgYaAIpKAAAy5RkxpMnAAC4GGgCKSgAAN+9b9xzZwAAcS4P2ikoAADfvW/cc2cAAHUvn9oBKQAA371v3HNnAAC8GfQCASkAAN+9b9xzZwAAvBn0AgEpAAAAAAAA/38AAHUvn9oBKQAAAAAAAP9/AAC5MEvbASkAAAAAAAD/fwAAABukAwEpAAAAAAAA/38AALkwS9uRJAAAnjxIjwAAAADBMdvbbSUAAJ48SI8AAAAAJTIP3MkmAACePEiPAAAAAMEx29spKAAAnjxIjwAAAAC5MEvbASkAAJ48SI8AAAAAdS+f2gEpAACePEiPAAAAAHEuD9opKAAAnjxIjwAAAAANLtvZySYAAJ48SI8AAAAAcS4P2m0lAACePEiPAAAAAHUvn9qRJAAAnjxIjwAAAAAAG6QDASkAACFCkSNzZwAAuTBL2wEpAAAhQpEjc2cAAMEx29spKAAAIUKRI3NnAAAIHDAEKSgAACFCkSNzZwAACBwwBCkoAAA1a5w5kycAAMEx29spKAAANWucOZMnAAAlMg/cySYAADVrnDmTJwAAbBxoBMkmAAA1a5w5kycAAAgcMAQpKAAAYsO4cAAAAABsHGgEySYAAGLDuHAAAAAACBwwBG0lAABiw7hwAAAAAAAbpAORJAAAYsO4cAAAAAC8GfQCkSQAAGLDuHAAAAAAuBhoAm0lAABiw7hwAAAAAFQYMALJJgAAYsO4cAAAAAC4GGgCKSgAAGLDuHAAAAAAvBn0AgEpAABiw7hwAAAAAAAbpAMBKQAAYsO4cAAAAABsHGgEF90AADVrnDlt2AAAJTIP3BfdAAA1a5w5bdgAAMEx29u72wAANWucOW3YAAAIHDAEu9sAADVrnDlt2AAACBwwBLvbAAAhQpEjjZgAAMEx29u72wAAIUKRI42YAAC5MEvb39oAACFCkSONmAAAABukA9/aAAAhQpEjjZgAAAAbpAPf2gAAAAAAAAGAAAC5MEvb39oAAAAAAAABgAAAdS+f2t/aAAAAAAAAAYAAALwZ9ALf2gAAAAAAAAGAAAC8GfQC39oAAN+9b9yNmAAAdS+f2t/aAADfvW/cjZgAAHEuD9q72wAA371v3I2YAAC4GGgCu9sAAN+9b9yNmAAAuBhoArvbAADLlGTGbdgAAHEuD9q72wAAy5Rkxm3YAAANLtvZF90AAMuUZMZt2AAAVBgwAhfdAADLlGTGbdgAAFQYMAIX3QAAy5RkxpMnAAANLtvZF90AAMuUZMaTJwAAcS4P2nfeAADLlGTGkycAALgYaAJ33gAAy5RkxpMnAAC4GGgCd94AAN+9b9xzZwAAcS4P2nfeAADfvW/cc2cAAHUvn9pP3wAA371v3HNnAAC8GfQCT98AAN+9b9xzZwAAvBn0Ak/fAAAAAAAA/38AAHUvn9pP3wAAAAAAAP9/AAC5MEvbT98AAAAAAAD/fwAAABukA0/fAAAAAAAA/38AALkwS9vf2gAAnjxIjwAAAADBMdvbu9sAAJ48SI8AAAAAJTIP3BfdAACePEiPAAAAAMEx29t33gAAnjxIjwAAAAC5MEvbT98AAJ48SI8AAAAAdS+f2k/fAACePEiPAAAAAHEuD9p33gAAnjxIjwAAAAANLtvZF90AAJ48SI8AAAAAcS4P2rvbAACePEiPAAAAAHUvn9rf2gAAnjxIjwAAAAAAG6QDT98AACFCkSNzZwAAuTBL20/fAAAhQpEjc2cAAMEx29t33gAAIUKRI3NnAAAIHDAEd94AACFCkSNzZwAACBwwBHfeAAA1a5w5kycAAMEx29t33gAANWucOZMnAAAlMg/cF90AADVrnDmTJwAAbBxoBBfdAAA1a5w5kycAAAgcMAR33gAAYsO4cAAAAABsHGgEF90AAGLDuHAAAAAACBwwBLvbAABiw7hwAAAAAAAbpAPf2gAAYsO4cAAAAAC8GfQC39oAAGLDuHAAAAAAuBhoArvbAABiw7hwAAAAAFQYMAIX3QAAYsO4cAAAAAC4GGgCd94AAGLDuHAAAAAAvBn0Ak/fAABiw7hwAAAAAAAbpANP3wAAYsO4cAAAAABhip61+SwAAHjvQoKIEAAAYYr2twE1AAB58UOFUCEAAHWDErnlMwAA8eFEhw8eAABZgva3+SwAALDeQ4WHDgAAYYr+v1k3AAB473jvvn0AAFmC/r8BNQAAsN558b16AAB1gxK55TMAAPHh8eG8eAAAYYr2twE1AAB58bDevXoAAAGA/r/5LAAAQoJ474gQAABZgva3+SwAAEOFsN6HDgAAdYMSueUzAABEh/HhDx4AAFmC/r8BNQAAQ4V58VAhAABhinZDWTcAAHjviBC+fQAAYYp+SwE1AAB58VAhvXoAAHWDYkrlMwAA8eEPHrx4AABZgnZDATUAALDehw69egAAYYrWTfksAAB47759iBAAAFmCfkv5LAAAsN69eocOAAB1g2JK5TMAAPHhvHgPHgAAYYp+SwE1AAB58b16UCEAAAGAdkP5LAAAQoKIEIgQAABZgnZDATUAAEOFhw5QIQAAdYNiSuUzAABEhw8eDx4AAFmCfkv5LAAAQ4VQIYcOAABhip61jPwAAHjvQoJ47wAAWYL2t4z8AACw3kOFefEAAHWDErmg9QAA8eFEh/HhAABhiva3gPQAAHnxQ4Ww3gAAAYD+v4z8AABCgnjveO8AAFmC/r+A9AAAQ4V58bDeAAB1gxK5oPUAAESH8eHx4QAAWYL2t4z8AABDhbDeefEAAGGK/r8o8gAAeO9470KCAABhiva3gPQAAHnxsN5DhQAAdYMSuaD1AADx4fHhRIcAAFmC/r+A9AAAsN558UOFAABhitZNjPwAAHjvvn147wAAYYp+S4D0AAB58b16sN4AAHWDYkqg9QAA8eG8ePHhAABZgn5LjPwAALDevXp58QAAYYp2QyjyAAB474gQQoIAAFmCdkOA9AAAsN6HDkOFAAB1g2JKoPUAAPHhDx5EhwAAYYp+S4D0AAB58VAhQ4UAAAGAdkOM/AAAQoKIEHjvAABZgn5LjPwAAEOFUCF58QAAdYNiSqD1AABEhw8e8eEAAFmCdkOA9AAAQ4WHDrDeAAAhn561+SwAAIgQQoKIEAAALqf2t/ksAABQIUOFhw4AAA6mErnlMwAADx5Ehw8eAAAhn/a3ATUAAIcOQ4VQIQAAhqn+v/ksAAC+fXjviBAAAC6n/r8BNQAAvXp58VAhAAAOphK55TMAALx48eEPHgAALqf2t/ksAAC9erDehw4AACGf/r9ZNwAAiBB47759AAAhn/a3ATUAAIcOsN69egAADqYSueUzAAAPHvHhvHgAAC6n/r8BNQAAUCF58b16AAAhn9ZN+SwAAIgQvn2IEAAAIZ9+SwE1AACHDr16UCEAAA6mYkrlMwAADx68eA8eAAAup35L+SwAAFAhvXqHDgAAIZ92Q1k3AACIEIgQvn0AAC6ndkMBNQAAUCGHDr16AAAOpmJK5TMAAA8eDx68eAAAIZ9+SwE1AACHDlAhvXoAAIapdkP5LAAAvn2IEIgQAAAup35L+SwAAL16UCGHDgAADqZiSuUzAAC8eA8eDx4AAC6ndkMBNQAAvXqHDlAhAAAhn561jPwAAIgQQoJ47wAAIZ/2t4D0AACHDkOFsN4AAA6mErmg9QAADx5Eh/HhAAAup/a3jPwAAFAhQ4V58QAAIZ/+vyjyAACIEHjvQoIAAC6n/r+A9AAAUCF58UOFAAAOphK5oPUAAA8e8eFEhwAAIZ/2t4D0AACHDrDeQ4UAAIap/r+M/AAAvn1473jvAAAup/a3jPwAAL16sN558QAADqYSuaD1AAC8ePHh8eEAAC6n/r+A9AAAvXp58bDeAAAhn9ZNjPwAAIgQvn147wAALqd+S4z8AABQIb16efEAAA6mYkqg9QAADx68ePHhAAAhn35LgPQAAIcOvXqw3gAAhql2Q4z8AAC+fYgQeO8AAC6ndkOA9AAAvXqHDrDeAAAOpmJKoPUAALx4Dx7x4QAALqd+S4z8AAC9elAhefEAACGfdkMo8gAAiBCIEEKCAAAhn35LgPQAAIcOUCFDhQAADqZiSqD1AAAPHg8eRIcAAC6ndkOA9AAAUCGHDkOFAAAhn4k8+SwAAHjvQoKIEAAAIZ/hPgE1AAB58UOFUCEAADWY/T/lMwAA8eFEhw8eAAAZl+E++SwAALDeQ4WHDgAAIZ/qRlk3AAB473jvvn0AABmX6kYBNQAAsN558b16AAA1mP0/5TMAAPHh8eG8eAAAIZ/hPgE1AAB58bDevXoAAMGU6kb5LAAAQoJ474gQAAAZl+E++SwAAEOFsN6HDgAANZj9P+UzAABEh/HhDx4AABmX6kYBNQAAQ4V58VAhAAAhn8JUWTcAAHjviBC+fQAAIZ/KXAE1AAB58VAhvXoAADWYrlvlMwAA8eEPHrx4AAAZl8JUATUAALDehw69egAAIZ8iX/ksAAB47759iBAAABmXylz5LAAAsN69eocOAAA1mK5b5TMAAPHhvHgPHgAAIZ/KXAE1AAB58b16UCEAAMGUwlT5LAAAQoKIEIgQAAAZl8JUATUAAEOFhw5QIQAANZiuW+UzAABEhw8eDx4AABmXylz5LAAAQ4VQIYcOAAAhn4k8jPwAAHjvQoJ47wAAGZfhPoz8AACw3kOFefEAADWY/T+g9QAA8eFEh/HhAAAhn+E+gPQAAHnxQ4Ww3gAAwZTqRoz8AABCgnjveO8AABmX6kaA9AAAQ4V58bDeAAA1mP0/oPUAAESH8eHx4QAAGZfhPoz8AABDhbDeefEAACGf6kYo8gAAeO9470KCAAAhn+E+gPQAAHnxsN5DhQAANZj9P6D1AADx4fHhRIcAABmX6kaA9AAAsN558UOFAAAhnyJfjPwAAHjvvn147wAAIZ/KXID0AAB58b16sN4AADWYrlug9QAA8eG8ePHhAAAZl8pcjPwAALDevXp58QAAIZ/CVCjyAAB474gQQoIAABmXwlSA9AAAsN6HDkOFAAA1mK5boPUAAPHhDx5EhwAAIZ/KXID0AAB58VAhQ4UAAMGUwlSM/AAAQoKIEHjvAAAZl8pcjPwAAEOFUCF58QAANZiuW6D1AABEhw8e8eEAABmXwlSA9AAAQ4WHDrDeAACfdYk8+SwAAIgQQoKIEAAAp33hPvksAABQIUOFhw4AAIt8/T/lMwAADx5Ehw8eAACfdeE+ATUAAIcOQ4VQIQAA/3/qRvksAAC+fXjviBAAAKd96kYBNQAAvXp58VAhAACLfP0/5TMAALx48eEPHgAAp33hPvksAAC9erDehw4AAJ916kZZNwAAiBB47759AACfdeE+ATUAAIcOsN69egAAi3z9P+UzAAAPHvHhvHgAAKd96kYBNQAAUCF58b16AACfdSJf+SwAAIgQvn2IEAAAn3XKXAE1AACHDr16UCEAAIt8rlvlMwAADx68eA8eAACnfcpc+SwAAFAhvXqHDgAAn3XCVFk3AACIEIgQvn0AAKd9wlQBNQAAUCGHDr16AACLfK5b5TMAAA8eDx68eAAAn3XKXAE1AACHDlAhvXoAAP9/wlT5LAAAvn2IEIgQAACnfcpc+SwAAL16UCGHDgAAi3yuW+UzAAC8eA8eDx4AAKd9wlQBNQAAvXqHDlAhAACfdYk8jPwAAIgQQoJ47wAAn3XhPoD0AACHDkOFsN4AAIt8/T+g9QAADx5Eh/HhAACnfeE+jPwAAFAhQ4V58QAAn3XqRijyAACIEHjvQoIAAKd96kaA9AAAUCF58UOFAACLfP0/oPUAAA8e8eFEhwAAn3XhPoD0AACHDrDeQ4UAAP9/6kaM/AAAvn1473jvAACnfeE+jPwAAL16sN558QAAi3z9P6D1AAC8ePHh8eEAAKd96kaA9AAAvXp58bDeAACfdSJfjPwAAIgQvn147wAAp33KXIz8AABQIb16efEAAIt8rlug9QAADx68ePHhAACfdcpcgPQAAIcOvXqw3gAA/3/CVIz8AAC+fYgQeO8AAKd9wlSA9AAAvXqHDrDeAACLfK5boPUAALx4Dx7x4QAAp33KXIz8AAC9elAhefEAAJ91wlQo8gAAiBCIEEKCAACfdcpcgPQAAIcOUCFDhQAAi3yuW6D1AAAPHg8eRIcAAKd9wlSA9AAAUCGHDkOFAAAH096gRT4AAHjvQoKIEAAAB9Map7ZTAAB58UOFUCEAAJPAFqq6UAAA8eFEhw8eAACWvRqnRT4AALDeQ4WHDgAAB9OKvPJZAAB473jvvn0AAJa9iry2UwAAsN558b16AACTwBaqulAAAPHh8eG8eAAAB9Map7ZTAAB58bDevXoAAFq3irxFPgAAQoJ474gQAACWvRqnRT4AAEOFsN6HDgAAk8AWqrpQAABEh/HhDx4AAJa9iry2UwAAQ4V58VAhAAAH02gd8lkAAHjviBC+fQAAB9PZMrZTAAB58VAhvXoAAJPA3S+6UAAA8eEPHrx4AACWvWgdtlMAALDehw69egAAB9MVOUU+AAB47759iBAAAJa92TJFPgAAsN69eocOAACTwN0vulAAAPHhvHgPHgAAB9PZMrZTAAB58b16UCEAAFq3aB1FPgAAQoKIEIgQAACWvWgdtlMAAEOFhw5QIQAAk8DdL7pQAABEhw8eDx4AAJa92TJFPgAAQ4VQIYcOAAAH096gu8EAAHjvQoJ47wAAlr0ap7vBAACw3kOFefEAAJPAFqpGrwAA8eFEh/HhAAAH0xqnSqwAAHnxQ4Ww3gAAWreKvLvBAABCgnjveO8AAJa9irxKrAAAQ4V58bDeAACTwBaqRq8AAESH8eHx4QAAlr0ap7vBAABDhbDeefEAAAfTirwOpgAAeO9470KCAAAH0xqnSqwAAHnxsN5DhQAAk8AWqkavAADx4fHhRIcAAJa9irxKrAAAsN558UOFAAAH0xU5u8EAAHjvvn147wAAB9PZMkqsAAB58b16sN4AAJPA3S9GrwAA8eG8ePHhAACWvdkyu8EAALDevXp58QAAB9NoHQ6mAAB474gQQoIAAJa9aB1KrAAAsN6HDkOFAACTwN0vRq8AAPHhDx5EhwAAB9PZMkqsAAB58VAhQ4UAAFq3aB27wQAAQoKIEHjvAACWvdkyu8EAAEOFUCF58QAAk8DdL0avAABEhw8e8eEAAJa9aB1KrAAAQ4WHDrDeAAC6Qd6gRT4AAIgQQoKIEAAAKlcap0U+AABQIUOFhw4AADJUFqq6UAAADx5Ehw8eAAC6QRqntlMAAIcOQ4VQIQAAZl2KvEU+AAC+fXjviBAAACpXiry2UwAAvXp58VAhAAAyVBaqulAAALx48eEPHgAAKlcap0U+AAC9erDehw4AALpBirzyWQAAiBB47759AAC6QRqntlMAAIcOsN69egAAMlQWqrpQAAAPHvHhvHgAACpXiry2UwAAUCF58b16AAC6QRU5RT4AAIgQvn2IEAAAukHZMrZTAACHDr16UCEAADJU3S+6UAAADx68eA8eAAAqV9kyRT4AAFAhvXqHDgAAukFoHfJZAACIEIgQvn0AACpXaB22UwAAUCGHDr16AAAyVN0vulAAAA8eDx68eAAAukHZMrZTAACHDlAhvXoAAGZdaB1FPgAAvn2IEIgQAAAqV9kyRT4AAL16UCGHDgAAMlTdL7pQAAC8eA8eDx4AACpXaB22UwAAvXqHDlAhAAC6Qd6gu8EAAIgQQoJ47wAAukEap0qsAACHDkOFsN4AADJUFqpGrwAADx5Eh/HhAAAqVxqnu8EAAFAhQ4V58QAAukGKvA6mAACIEHjvQoIAACpXirxKrAAAUCF58UOFAAAyVBaqRq8AAA8e8eFEhwAAukEap0qsAACHDrDeQ4UAAGZdiry7wQAAvn1473jvAAAqVxqnu8EAAL16sN558QAAMlQWqkavAAC8ePHh8eEAACpXirxKrAAAvXp58bDeAAC6QRU5u8EAAIgQvn147wAAKlfZMrvBAABQIb16efEAADJU3S9GrwAADx68ePHhAAC6QdkySqwAAIcOvXqw3gAAZl1oHbvBAAC+fYgQeO8AACpXaB1KrAAAvXqHDrDeAAAyVN0vRq8AALx4Dx7x4QAAKlfZMrvBAAC9elAhefEAALpBaB0OpgAAiBCIEEKCAAC6QdkySqwAAIcOUCFDhQAAMlTdL0avAAAPHg8eRIcAACpXaB1KrAAAUCGHDkOFAAA9IFN41TgAAEQJUSL9egAAAACTfNU4AAAAAJEj/XoAAAAAz3A9PAAAAABJE39+AAAwHfdsPTwAAAIFyRJ/fgAA/38AANPSAAC/fgAA9+0AAKN7397T0gAAfXow3/ftAABTeMPfK8cAALt2MeDu2wAAk3wAACvHAAC9egAA7tsAAAAA/3/T0gAAAAC/fvftAAAhIaN709IAANAgfXr37QAAPSBTeCvHAADPH7t27tsAAAAAk3wrxwAAAAC9eu7bAABTeMPf1TgAAFEivPb9egAAk3wAANU4AACRIwAA/XoAAM9wAAA9PAAASRMAAH9+AAD3bNDiPTwAAMkS/vp/fgAAPSBTeCvHAABECVEiA4UAAEk+42srxwAAyBHPHgOFAABpOLNhw8MAAMQJyBCBgQAAMB33bMPDAAACBckSgYEAAKN7394tLQAAfXow3wkSAAD/fwAALS0AAL9+AAAJEgAAk3wAANU4AAC9egAAEiQAAFN4w9/VOAAAu3Yx4BIkAAACQNtu09IAAF8/tm337QAAST7jayvHAABePXVq7tsAAFN4w98rxwAAUSK89gOFAADja7fBK8cAAM8eOO4DhQAAs2GXx8PDAADIEDz2gYEAAPds0OLDwwAAyRL++oGBAABJPuNr1TgAAMgRzx79egAAaTizYT08AADECcgQf34AANtuA8DT0gAAtm2hwPftAADja7fBK8cAAHVqosLu2wAAAkDbbi0tAABfP7ZtCRIAACEho3stLQAA0CB9egkSAAA9IFN41TgAAM8fu3YSJAAAST7ja9U4AABePXVqEiQAAONrt8HVOAAAzx447v16AACzYZfHPTwAAMgQPPZ/fgAAFlgWWCvHAAAMGQwZA4UAAMZPxk/DwwAAxg3GDYGBAADbbgPALS0AALZtocAJEgAA42u3wdU4AAB1aqLCEiQAAIJaglrT0gAArFmsWfftAAAWWBZYK8cAAOtW61bu2wAAFljqpyvHAAAMGfTmA4UAAMZPOrDDwwAAxg068oGBAAAWWBZY1TgAAAwZDBn9egAAxk/GTz08AADGDcYNf34AAIJafqXT0gAArFlUpvftAAAWWOqnK8cAAOtWFanu2wAAglqCWi0tAACsWaxZCRIAABZYFljVOAAA61brVhIkAAAWWOqn1TgAAAwZ9Ob9egAAxk86sD08AADGDTryf34AAONrST4rxwAAzx7IEQOFAACzYWk4w8MAAMgQxAmBgQAAglp+pS0tAACsWVSmCRIAABZY6qfVOAAA61YVqRIkAADbbgJA09IAALZtXz/37QAA42tJPivHAAB1al497tsAAEk+HZQrxwAAyBEx4QOFAABpOE2ew8MAAMQJOO+BgQAA42tJPtU4AADPHsgR/XoAALNhaTg9PAAAyBDECX9+AAACQCWR09IAAF8/SpL37QAAST4dlCvHAABePYuV7tsAANtuAkAtLQAAtm1fPwkSAADja0k+1TgAAHVqXj0SJAAAST4dlNU4AADIETHh/XoAAGk4TZ49PAAAxAk4739+AABTeD0gK8cAAFEiRAkDhQAA92wwHcPDAADJEgIFgYEAAAJAJZEtLQAAXz9KkgkSAABJPh2U1TgAAF49i5USJAAAo3shIdPSAAB9etAg9+0AAFN4PSArxwAAu3bPH+7bAAA9IK2HK8cAAEQJr90DhQAAMB0Jk8PDAAACBTftgYEAAFN4PSDVOAAAUSJECf16AAD3bDAdPTwAAMkSAgV/fgAAISFdhNPSAADQIIOF9+0AAD0grYcrxwAAzx9Fie7bAACjeyEhLS0AAH160CAJEgAAU3g9INU4AAC7ds8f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AAD/fwAAAAABgEwAFZMAAAAA/38AAAAAAYBMAMmUAAAAAP9/AAAAAAWBTAAtlgAAAAD/fwAAAAClgkwAtZYAAAAA/38AAAAARYRMAC2WAAAAAP9/AAAAAEmFTADJlAAAAAD/fwAAAAABgOz9FZMAAI2YAADbtAAAAYBMABWTAACNmAAA27QAAAWBTACxkQAAjZgAANu0AAAFgez9sZEAAI2YAADbtAAABYHs/bGRAABt2AAARIYAAAWBTACxkQAAbdgAAESGAAClgkwAKZEAAG3YAABEhgAApYLs/SmRAABt2AAARIYAAAWB7P2xkQAAAAABgAAAAAClguz9KZEAAAAAAYAAAAAARYTs/bGRAAAAAAGAAAAAAEmF7P0VkwAAAAABgAAAAABJhez9yZQAAAAAAYAAAAAARYTs/S2WAAAAAAGAAAAAAKWC7P21lgAAAAABgAAAAAAFgez9LZYAAAAAAYAAAAAAAYDs/cmUAAAAAAGAAAAAAAGA7P0VkwAAAAABgAAAAAClguz9S2kAAJMnAABEhgAApYJMAEtpAACTJwAARIYAAEWETADTaQAAkycAAESGAABFhOz902kAAJMnAABEhgAARYTs/dNpAABzZwAA27QAAEWETADTaQAAc2cAANu0AABJhUwAN2sAAHNnAADbtAAASYXs/TdrAABzZwAA27QAAEmF7P03awAA/38AAAAAAABJhUwAN2sAAP9/AAAAAAAASYVMAOtsAAD/fwAAAAAAAEmF7P3rbAAA/38AAAAAAABJhez962wAAHNnAAAlSwAASYVMAOtsAABzZwAAJUsAAEWETABPbgAAc2cAACVLAABFhOz9T24AAHNnAAAlSwAARYTs/U9uAACTJwAAvHkAAEWETABPbgAAkycAALx5AAClgkwA124AAJMnAAC8eQAApYLs/dduAACTJwAAvHkAAKWC7P3XbgAAbdgAALx5AAClgkwA124AAG3YAAC8eQAABYFMAE9uAABt2AAAvHkAAAWB7P1PbgAAbdgAALx5AAAFgez9T24AAI2YAAAlSwAABYFMAE9uAACNmAAAJUsAAAGATADrbAAAjZgAACVLAAABgOz962wAAI2YAAAlSwAAAYDs/etsAAABgAAAAAAAAAGATADrbAAAAYAAAAAAAAABgEwAN2sAAAGAAAAAAAAAAYDs/TdrAAABgAAAAAAAAEmFTAA3awAAAAD/fwAAAABFhEwA02kAAAAA/38AAAAApYJMAEtpAAAAAP9/AAAAAAWBTADTaQAAAAD/fwAAAAABgEwAN2sAAAAA/38AAAAAAYBMAOtsAAAAAP9/AAAAAAWBTABPbgAAAAD/fwAAAAClgkwA124AAAAA/38AAAAARYRMAE9uAAAAAP9/AAAAAEmFTADrbAAAAAD/fwAAAAABgOz9N2sAAI2YAADbtAAAAYBMADdrAACNmAAA27QAAAWBTADTaQAAjZgAANu0AAAFgez902kAAI2YAADbtAAABYHs/dNpAABt2AAARIYAAAWBTADTaQAAbdgAAESGAAClgkwAS2kAAG3YAABEhgAApYLs/UtpAABt2AAARIYAAAWB7P3TaQAAAAABgAAAAAClguz9S2kAAAAAAYAAAAAARYTs/dNpAAAAAAGAAAAAAEmF7P03awAAAAABgAAAAABJhez962wAAAAAAYAAAAAARYTs/U9uAAAAAAGAAAAAAKWC7P3XbgAAAAABgAAAAAAFgez9T24AAAAAAYAAAAAAAYDs/etsAAAAAAGAAAAAAAGA7P03awAAAAABgAAAAABbfez9S2kAAJMnAABEhgAAW31MAEtpAACTJwAARIYAAPt+TADTaQAAkycAAESGAAD7fuz902kAAJMnAABEhgAA+37s/dNpAABzZwAA27QAAPt+TADTaQAAc2cAANu0AAD/f0wAN2sAAHNnAADbtAAA/3/s/TdrAABzZwAA27QAAP9/7P03awAA/38AAAAAAAD/f0wAN2sAAP9/AAAAAAAA/39MAOtsAAD/fwAAAAAAAP9/7P3rbAAA/38AAAAAAAD/f+z962wAAHNnAAAlSwAA/39MAOtsAABzZwAAJUsAAPt+TABPbgAAc2cAACVLAAD7fuz9T24AAHNnAAAlSwAA+37s/U9uAACTJwAAvHkAAPt+TABPbgAAkycAALx5AABbfUwA124AAJMnAAC8eQAAW33s/dduAACTJwAAvHkAAFt97P3XbgAAbdgAALx5AABbfUwA124AAG3YAAC8eQAAu3tMAE9uAABt2AAAvHkAALt77P1PbgAAbdgAALx5AAC7e+z9T24AAI2YAAAlSwAAu3tMAE9uAACNmAAAJUsAALd6TADrbAAAjZgAACVLAAC3euz962wAAI2YAAAlSwAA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x20AABs3CRI5cgAA63c0A3NtAABaNRIkt24AACd+NAODYAAAkSL9evz3AABPfTQDEl4AABAg/Xp58AAAM3yQA5peAABIEX9+vPcAAPN8kAPHYAAAyRJ/fr77AADrdxT0c20AAIcPA4UQIAAAY3e481dsAABECIGBSBEAAKN9/AHqXQAAOXIJEuXIAABPfTQDEl4AALduEiSmygAAE3hM9cdtAAAbN/ftOXIAAI91TPWnbgAAThz37X17AAB7dRT0T24AAE0b7tu7dwAA63cU9HNtAABaNe7bt24AAE99FPQSXgAAECADhXnwAAAzfLjzml4AAEgRgYG89wAAG3o0AxdsAABLFv16zRsAAFd5kAMfawAABgx/fgcPAACjfUz16l0AADly9+3lyAAAT30U9BJeAAC3bu7bpsoAAFN6/AFfbAAA504JEjFjAAAbejQDF2wAAKZMEiTvXwAA73s0A+JbAADNG/16tekAAPd6kAOmXAAABw9/fvrzAAAbehT0F2wAAEsWA4XNGwAAV3m48x9rAAAGDIGBBw8AADd8/AGmWwAAMWMJEhmxAADvezQD4lsAAO9fEiRaswAAU3pM9V9sAADnTvftMWMAABt6FPQXbAAApkzu2+9fAADvexT04lsAAM0bA4W16QAA93q486ZcAAAHD4GB+vMAAO97NANDagAAzRv9eksWAAD3epADe2kAAAcPf34GDAAAN3xM9aZbAAAxY/ftGbEAAO97FPTiWwAA71/u21qzAAA3fPwBe2oAADFjCRLnTgAA73s0A0NqAADvXxIkpkwAABt6NAMOWgAASxb9ejPkAABXeZADBlsAAAYMf3758AAA73sU9ENqAADNGwOFSxYAAPd6uPN7aQAABw+BgQYMAABTevwBxlkAAOdOCRLPnAAAG3o0Aw5aAACmTBIkEaAAADd8TPV7agAAMWP37edOAADvexT0Q2oAAO9f7tumTAAAG3oU9A5aAABLFgOFM+QAAFd5uPMGWwAABgyBgfnwAABPfTQDE2gAABAg/XqHDwAAM3yQA4tnAABIEX9+RAgAAFN6TPXGWQAA50737c+cAAAbehT0DloAAKZM7tsRoAAAo338ATtoAAA5cgkSGzcAAE99NAMTaAAAt24SJFo1AADrdzQDrlgAAIcP/Xrw3wAAY3eQA8pZAABECH9+uO4AAE99FPQTaAAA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52kU9OJbAAARoO7bWrMAAOdpFPTiWwAAM+QDhbXpAADfarjzplwAAPnwgYH68wAAn2n8AaZbAADPnAkSGbEAAOdpNAPiWwAAEaASJFqzAADnaTQD4lsAADPk/Xq16QAA32qQA6ZcAAD58H9++vMAAINrTPXGWQAAGbH37c+cAAC7axT0DloAAFqz7tsRoAAAu2sU9A5aAAC16QOFM+QAAH9suPMGWwAA+vOBgfnwAACDa/wBxlkAABmxCRLPnAAAu2s0Aw5aAABasxIkEaAAALtrNAMOWgAAten9ejPkAAB/bJADBlsAAPrzf3758AAAw21M9VpYAADlyPftx40AAOttFPSuWAAApsru20mRAADrbRT0rlgAAHnwA4Xw3wAAc26488pZAAC894GBuO4AAMNt/AFaWAAA5cgJEseNAADrbTQDrlgAAKbKEiRJkQAA6200A65YAAB58P168N8AAHNukAPKWQAAvPd/frjuAABHcEz1elcAALLj9+2DhAAAW3AU9NZXAACz5O7bRYgAAFtwFPTWVwAA/PcDhW/dAACjcLjzClkAAL77gYE37QAAR3D8AXpXAACy4wkSg4QAAFtwNAPWVwAAs+QSJEWIAABbcDQD1lcAAPz3/Xpv3QAAo3CQAwpZAAC++39+N+0AAOtyFPj+VQAAAAAAAAGAAADrcnT6/lUAAAAAAAABgAAA03V0+lJWAACOHAAAQoMAANN1FPhSVgAAjhwAAEKDAACXeHT6SlcAAJs3AADHjAAAl3gU+EpXAACbNwAAx4wAABN7dPraWAAA508AAM6bAAATexT42lgAAOdPAADOmwAAI310+upaAAAyZAAAGbAAACN9FPjqWgAAMmQAABmwAACzfnT6Zl0AADlzAABlyAAAs34U+GZdAAA5cwAAZcgAAKt/dPorYAAAvnwAAHLjAACrfxT4K2AAAL58AABy4wAA/390+hNjAAD/fwAAAAAAAP9/FPgTYwAA/38AAAAAAACrf3T6+2UAAL58AACOHAAAq38U+PtlAAC+fAAAjhwAALN+dPq/aAAAOXMAAJs3AACzfhT4v2gAADlzAACbNwAAI310+jtrAAAyZAAA508AACN9FPg7awAAMmQAAOdPAAATe3T6S20AAOdPAAAyZAAAE3sU+EttAADnTwAAMmQAAJd4dPrbbgAAmzcAADlzAACXeBT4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`,kd=" .'`,:;-_~=+<>/\\|()[]{}^!?ilc7vxzoTLJYsuneXVA4K20OQ8#%&@$BMW",Ad=60,jd=`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Md=class{constructor(e,t){this.renderer=e,this.font=t,this.full=new Jt(4,4,{samples:4,type:v}),this.solid=new Jt(4,4,{samples:4,type:v}),this.cells=new Jt(4,4,{magFilter:a,minFilter:a,depthBuffer:!1}),this.shapes=Array.from({length:120},()=>new K),this.pick=new ka({glslVersion:Ue,depthTest:!1,depthWrite:!1,uniforms:{tPic:{value:this.full.texture},uGrid:{value:new G},uShape:{value:this.shapes}},vertexShader:jd,fragmentShader:`
        in vec2 vUv; out vec4 o; uniform sampler2D tPic; uniform vec2 uGrid; uniform vec3 uShape[120];
        vec4 at(vec2 cell, vec2 p) { vec4 c = texture(tPic, (cell + p) / uGrid); return vec4(pow(clamp(c.rgb, 0., 1.), vec3(.4545)) * c.a, c.a); }
        float lum(vec4 c) { return dot(c.rgb, vec3(.3, .55, .15)); }
        void main() {
          vec2 cell = floor(gl_FragCoord.xy); vec4 sum = vec4(0.); float z[6];
          for (int i = 0; i < 6; i++) {
            vec2 mid = vec2(i % 2 == 0 ? .25 : .75, (5. - 2. * float(i / 2)) / 6.);
            vec4 a = at(cell, mid + vec2(-.12, .08)) + at(cell, mid + vec2(.12, .08)) + at(cell, mid + vec2(-.12, -.08)) + at(cell, mid + vec2(.12, -.08));
            z[i] = lum(a) / 4.; sum += a / 24.;
          }
          float top = 0.; for (int i = 0; i < 6; i++) top = max(top, z[i]);
          if (top < .035) { o = vec4(0.); return; }
          for (int i = 0; i < 6; i++) z[i] = z[i] * z[i] / top;          // sharpens edges inside the cell
          vec3 A = vec3(z[0], z[1], z[2]), B = vec3(z[3], z[4], z[5]); float best = 1e9; int hit = 0;
          for (int g = 0; g < ${Ad}; g++) {
            vec3 a = A - uShape[g * 2], b = B - uShape[g * 2 + 1]; float d = dot(a, a) + dot(b, b);
            if (d < best) { best = d; hit = g; }
          }
          vec3 hue = sum.rgb / max(max(sum.r, max(sum.g, sum.b)), 1e-3);
          o = vec4(hue * (.42 + .58 * clamp(top * 1.25, 0., 1.)), float(hit) / 255.);
        }`}),this.show=new ka({glslVersion:Ue,depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,blending:0,uniforms:{tPic:{value:this.full.texture},tCells:{value:this.cells.texture},tAtlas:{value:null},tSolid:{value:this.solid.texture},uMorph:{value:0},uBody:{value:new K},uGrid:{value:new G},uSize:{value:new G},uCell:{value:new G},uLens:{value:new K},uInk:{value:new X},uMark:{value:new X},uLight:{value:0},uPx:{value:1}},vertexShader:jd,fragmentShader:`
        in vec2 vUv; out vec4 o; uniform sampler2D tPic, tCells, tAtlas, tSolid; uniform float uMorph; uniform vec3 uBody; uniform vec2 uGrid, uSize, uCell; uniform vec3 uLens, uInk, uMark; uniform float uLight, uPx;
        void main() {
          vec2 px = vUv * uSize, cellAt = px / uCell, cell = floor(cellAt), in1 = cellAt - cell;
          vec4 c = texelFetch(tCells, ivec2(cell), 0); float g = floor(c.a * 255. + .5);
          float ink = texture(tAtlas, vec2((g + in1.x) / ${Ad}., in1.y)).r;
          float sat = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
          vec3 day = mix(uInk, c.rgb * .62, smoothstep(.18, .5, sat));    // dark ink on the light sheet, colour kept where there is some
          vec3 col = mix(c.rgb, day, uLight);
          vec4 text = vec4(col * ink, ink);
          vec4 pic = texture(tPic, vUv); pic.rgb = pow(clamp(pic.rgb, 0., 1.), vec3(.4545)); pic.rgb *= pic.a;
          vec2 d = abs(px - uLens.xy); float r = uLens.z, box = max(d.x, d.y), t = 1.25 * uPx;
          float inside = step(box, r);
          vec4 shape = text, under = pic;
          if (uMorph > 0.) {
            // is the body in this cell, and has the change reached it
            float has = 0.; for (int i = 0; i < 5; i++) { vec2 at = i == 4 ? vec2(.5) : vec2(i % 2 == 0 ? .2 : .8, i < 2 ? .2 : .8); has = max(has, texture(tSolid, (cell + at) * uCell / uSize).a); }
            float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
            float order = clamp(distance((cell + .5) * uCell, uBody.xy) / max(uBody.z, 1.) * .72 + h * .28, 0., 1.);
            if (has > .02) {
              float formed = step(order, uMorph * 1.06 - .03);
              vec4 body = texture(tSolid, vUv); body.rgb = pow(clamp(body.rgb, 0., 1.), vec3(.4545)); body.rgb *= body.a;
              shape = mix(text, body, formed); under = mix(body, text, formed);
              // the characters on the edge of the change reshuffle
              if (uMorph < 1. && abs(order - uMorph) < .09) {
                float g2 = floor(fract(h * 91.7 + floor(uMorph * 14.) * .137) * ${Ad}.);
                float i2 = texture(tAtlas, vec2((g2 + in1.x) / ${Ad}., in1.y)).r;
                shape = vec4(uMark * i2, i2);
              }
            }
          }
          vec4 col4 = mix(shape, under, inside);
          float edge = step(abs(box - r), t) * step(r * .62, min(d.x, d.y));                  // four corner brackets
          float tick = step(min(d.x, d.y), t) * step(r - 7. * uPx, box) * step(box, r + 7. * uPx); // and four ticks
          float m = max(edge, tick) * step(1., r);
          o = mix(col4, vec4(uMark, 1.), m);
        }`}),this.cam=new Io(-1,1,1,-1,0,1),this.mesh=new fi(new ya(2,2),this.pick),this.mesh.frustumCulled=!1,this.stage=new Fn,this.stage.add(this.mesh)}resize(e,t,n,r){let i=Math.round(e*n),a=Math.round(t*n),o=Math.round(r*n),s=Math.round(r*.6*n),c=Math.ceil(i/s),l=Math.ceil(a/o);this.full.setSize(i,a),this.solid.setSize(i,a),this.cells.setSize(c,l);let u=new G(i/s,a/o);this.show.uniforms.uGrid.value.copy(u),this.show.uniforms.uSize.value.set(i,a),this.show.uniforms.uCell.value.set(s,o),this.show.uniforms.uPx.value=n,this.pick.uniforms.uGrid.value.copy(u),(this.cw!==s||this.ch!==o)&&(this.cw=s,this.ch=o,this.atlas(s,o))}atlas(e,t){let n=document.createElement(`canvas`);n.width=e*Ad,n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0});r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`600 ${t*.92}px ${this.font}`,[...kd].forEach((n,i)=>{r.save(),r.beginPath(),r.rect(i*e,0,e,t),r.clip(),r.fillText(n,(i+.5)*e,t*.53),r.restore()});let i=r.getImageData(0,0,n.width,t).data,o=new Float32Array(360),s=0;for(let r=0;r<Ad;r++)for(let a=0;a<6;a++){let c=r*e+a%2*e/2,l=Math.floor(a/2)*t/3,u=0,d=0;for(let r=Math.floor(l);r<l+t/3;r++)for(let a=Math.floor(c);a<c+e/2;a++)u+=i[(Math.min(r,t-1)*n.width+a)*4+3],d++;o[r*6+a]=u/d/255,s=Math.max(s,u/d/255)}for(let e=0;e<Ad;e++)this.shapes[e*2].fromArray(o,e*6).divideScalar(s),this.shapes[e*2+1].fromArray(o,e*6+3).divideScalar(s);this.show.uniforms.tAtlas.value?.dispose();let c=new pa(n);c.generateMipmaps=!1,c.minFilter=c.magFilter=a,r.globalCompositeOperation=`destination-over`,r.fillStyle=`#000`,r.fillRect(0,0,n.width,t),this.show.uniforms.tAtlas.value=c}render(e,t,n){let r=this.renderer,i=this.show.uniforms,a=n?.k??0;i.uMorph.value=a,a>0&&(i.uBody.value.set(n.x,n.y,n.r),t.layers.set(1),r.setRenderTarget(this.solid),r.clear(),r.render(e,t),t.layers.set(0)),r.setRenderTarget(this.full),r.clear(),r.render(e,t),this.mesh.material=this.pick,r.setRenderTarget(this.cells),r.render(this.stage,this.cam),this.mesh.material=this.show,r.setRenderTarget(null),r.render(this.stage,this.cam)}},Nd=Math.PI*2,{sin:Pd,cos:Fd,min:Id,max:Ld,floor:Rd}=Math,zd=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),Bd=e=>e-Nd*Math.round(e/Nd),Vd=e=>(e=Id(1,Ld(0,e)),e*e*(3-2*e)),Hd=e=>({x:Pd(e*.5)*.55,z:Pd(e)*.35,roll:-Fd(e*.5)*.14}),Ud=e=>({x:Pd(e*.45)*.6,z:Fd(e*.45)*.6,yaw:e*.45,roll:-.12}),Wd=e=>({x:Pd(e*.55)*.75,yaw:Pd(e*1.1)*.7,pitch:.06}),Gd=e=>({x:[-.65,0,.65,0][Rd(e/1.8)%4],y:Pd(e*3.5)*.05,pitch:.12}),Kd=e=>({y:Pd(e*1.6)*.18,yaw:Rd(e)*Nd/12}),qd=e=>({z:.55+Pd(e*.4)*.55,y:Pd(e*1.3)*.08,pitch:.1}),Jd=e=>{let t=Rd(e/2.2)%4;return{x:[-.55,.55,.55,-.55][t],z:[-.45,-.45,.45,.45][t],yaw:-t*Nd/4,pitch:.1}},Yd=e=>({yaw:e*.7,pitch:.24,y:Pd(e*.8)*.06}),Xd=e=>({y:Pd(e*.7)*.1,pitch:.2+Pd(e*.5)*.08,yaw:Pd(e*.25)*.5}),Zd=e=>{let t=e%6/6;return t<.75?{y:-.45+t*1.35,pitch:-.14}:{y:.56-(t-.75)*4,pitch:.3}},Qd=e=>({x:Fd(e*.8)*.6,y:Pd(e*.8)*.3,roll:Pd(e*.8)*.3,yaw:Pd(e*.4)*.4}),$d=e=>({y:.3+Pd(e*.9)*.07,yaw:Pd(e*.35)*.9,pitch:-.06}),ef=e=>{let t=e%7/7;return{z:-1.1+t*2,y:Pd(t*Math.PI)*.25,pitch:.2-t*.24}},tf=e=>({y:-.9+Vd(e/2.5)*.9+Pd(e*1.2)*.05}),nf=e=>({y:-.4+Pd(e)*.03,yaw:e*.12}),rf={home:Hd,welcome:Hd,mission:Ud,tracker:Wd,tools:Wd,board:Gd,builds:Gd,daily:Kd,inbox:qd,plan:Jd,parts:Yd,library:Yd,port:Yd,learn:Xd,books:Xd,skills:Zd,progress:Zd,community:Qd,cred:$d,apply:ef,start:tf,console:nf};function af(e=`home`){let t={x:0,y:0,z:0,pitch:0,yaw:0,roll:0},n=e,r=0,i=1.5,a=0,o=0,s=0,c=1,l=0,u=0,d=0,f=scrollY,p=0,m=-1e4,h=()=>{c=0,l=3,m=performance.now()},g=()=>{d=0};return addEventListener(`input`,e=>{g(),e.target.matches?.(`input, textarea, [contenteditable]`)&&(a=1)},!0),addEventListener(`journal:done`,()=>{g(),h()}),addEventListener(`change`,g,!0),addEventListener(`click`,e=>{g(),e.target.closest?.(`button, a, [role=button]`)&&(o=1)},!0),addEventListener(`scroll`,()=>{g();let e=scrollY-f;f=scrollY,s=Ld(-1,Id(1,s+e/220))},{passive:!0}),addEventListener(`pointermove`,g,{passive:!0}),addEventListener(`keydown`,g,!0),{view(e){e!==n&&(n=e,r=0,i=3,g())},step(e){let f=performance.now();f-p>1e3&&(a=o=s=0,f-m>1e3&&(c=1,l=0)),p=f,r+=e,i+=e,d+=e;let h=(d>45?nf:rf[n]||Hd)(r);for(let n of[`x`,`y`,`z`,`pitch`,`roll`])t[n]=zd(t[n],h[n]||0,2.2,e);t.yaw+=Bd((h.yaw||0)-t.yaw)*(1-Math.exp(-2.6*e)),a=zd(a,0,3,e),o=zd(o,0,5,e),s=zd(s,0,2.5,e),l=Ld(0,l-e),c=Id(1,c+e/1.1);let g=i%11,_=Vd((g-4)/1.5)-Vd((g-9.3)/1.5);return u=zd(u,Id(1,Ld(0,_,Id((3-l)*2.5,l*1.5))),6,e),{x:t.x,y:t.y+o*.12+Pd(Vd(c)*Math.PI)*.45+s*.22+a*Pd(r*24)*.025,z:t.z,pitch:t.pitch+s*.35+a*.16,yaw:t.yaw+a*Pd(r*17)*.09,roll:t.roll+(c<1?Vd(c)*Nd:0),morph:u<.004?0:u>.996?1:u}}}}var of=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),sf=9,cf={home:[.62,1.45,5.1],mission:[2.75,2.6,7.2],tracker:[-.5,2.2,5.2],board:[.05,4.6,4.2],daily:[1.2,.7,5.4],inbox:[-1.1,1.3,5.4],plan:[2.5,4.2,7.4],parts:[.8,3.4,4],skills:[-.8,-.7,4.6],learn:[1.8,1.6,5.8],books:[-1.6,1.1,5.2],community:[2.2,.9,6.2],cred:[-.2,1,5.2],port:[.35,.4,4.8],apply:[3,1.2,6.2],start:[0,1.7,6.4],console:[-.75,5,4.4],builds:[.7,2.9,4.4],bench:[2.72,1,5],field:[-.4,1.4,6.6],record:[1.5,2.4,5.6],concepts:[-1.2,2,4.8],map:[.2,5,5.4],notes:[1.9,.9,5.2],contribute:[-2.4,1.6,6],public:[.5,.8,6.2]};async function lf({stage:e,phases:t,now:n,dark:r,view:i,font:a,touch:o,onFirstFrame:s,onLost:c}){let l=document.createElement(`canvas`),u=new Su({canvas:l,alpha:!0,antialias:!1,powerPreference:`low-power`});u.setClearColor(0,0);let d=new Fn,f=new jo(34,1,.1,90),p=new Ls(u);d.environment=p.fromScene(new Ed,.03).texture,p.dispose();let m=new Ro(16777215,2.6);m.position.set(3,6,4),d.add(m);let h=new Ro(9227263,2.2);h.position.set(-5,2,-5),d.add(h);let g=new Md(u,a),_=Uint8Array.from(atob(Od.slice(Od.indexOf(`,`)+1)),e=>e.charCodeAt(0)),v=(await new Eu().parseAsync(_.buffer,``)).scene,y=new Xn().setFromObject(v),b=y.getSize(new K);v.scale.setScalar(2.7/Math.max(b.x,b.z)),y.getCenter(v.position).multiplyScalar(-v.scale.x);let x=new Dn;x.add(v),d.add(x),v.traverse(e=>{e.isMesh&&e.layers.enable(1)}),m.layers.enable(1),h.layers.enable(1);let S=af(i),C={k:0,x:0,y:0,r:1},w=[0,1,2,3].map(e=>v.getObjectByName(`Prop`+e)).filter(Boolean),T=v.getObjectByName(`Gimbal`),E=new ba(2.5,.085,5,6),D=new va(.05,.05,2.6,5),O=t.map((e,t)=>{let n=new ja({roughness:.5,metalness:.1,transparent:!0}),r=new Dn,i=new fi(E,n);i.rotation.z=Math.PI/6;let a=[-1,1].map(e=>{let t=new fi(D,n);return t.position.set(e*1.3,-3.4,0),t});return r.add(i,...a),r.userData={m:n,i:t},d.add(r),r}),k=new fi(new ya(90,90,120,120).rotateX(-Math.PI/2),new ka({uniforms:{uZ:{value:0},uCol:{value:new X},uK:{value:1}},transparent:!0,vertexShader:`uniform float uZ; varying float vH, vD;
      float h(vec2 p) { return sin(p.x * .31 + 1.3) * cos(p.y * .23) + .55 * sin(p.x * .13 - p.y * .37) + .3 * sin(p.x * .7 + p.y * .53); }
      void main() { vec3 p = position; vec2 w = p.xz + vec2(0., uZ); vH = h(w); p.y += vH * 1.15 * smoothstep(1., 12., abs(p.x) + 2.); vD = length(p.xz); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform vec3 uCol; uniform float uK; varying float vH, vD;
      void main() { float f = vH * 3.2, w = fwidth(f) * 1.3; float l = 1. - smoothstep(0., w, abs(fract(f) - .5));
        float a = l * smoothstep(38., 7., vD) * uK; gl_FragColor = vec4(uCol * a, a); }`,premultipliedAlpha:!0}));k.position.y=-4.2,d.add(k);let A={past:0,now:0,next:0};function ee(e){let t=g.show.uniforms;t.uLight.value=+!e,t.uInk.value.set(0).setRGB(.1,.13,.16),t.uMark.value.setRGB(...e?[1,.48,.1]:[.66,.27,0]),k.material.uniforms.uCol.value.setRGB(...e?[.07,.16,.24]:[.12,.15,.18]),k.material.uniforms.uK.value=e?1:.8,A.past=e?3120744:1862466,A.now=16742938,A.next=e?5599359:9083301,te()}function te(){O.forEach(e=>e.userData.m.color.set(e.userData.i<n?A.past:e.userData.i===n?A.now:A.next))}let j=1,M=1,N=!1,P=4;function ne(){if(j=e.clientWidth,M=e.clientHeight,!j||!M)return;let t=Math.min(devicePixelRatio||1,o?1.75:1.5);u.setPixelRatio(1),u.setSize(Math.round(j*t),Math.round(M*t),!1);let n=N;N=j<760,P=Math.max(P,N===n?0:4),g.resize(j,M,t,j<760?10:13),g.dpr=t,f.aspect=j/M,f.updateProjectionMatrix()}let F=new K,re=new G,ie=!1,ae=0,oe=0;addEventListener(`pointermove`,t=>{if(t.pointerType!==`mouse`)return;let n=e.getBoundingClientRect();ae=t.clientX-n.left,oe=t.clientY-n.top,ie=oe>=0&&oe<=n.height},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{ie=!1});let I={a:cf.home[0],y:cf.home[1],d:cf.home[2]*1.5,shift:0},L=i,se=0,ce=0,le=null,ue=new K,de=new K;function fe(e){ce+=e;let t=L===`home`,[r,i,a]=cf[L]||cf.home,o=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);I.a=of(I.a,r+Math.sin(ce*.13)*.16+o*1.5,1.7,e),I.y=of(I.y,i+Math.sin(o*Math.PI)*1.2,1.7,e),I.d=of(I.d,a*(N?1.3:1),1.7,e),I.shift=of(I.shift,N?t?0:.28:t?.21:.27,2.4,e),se=of(se,0,1.3,e);let s=ie?ae/j-.5:0,c=ie?oe/M-.5:0,l=S.step(e),u=Math.sin(I.a),d=Math.cos(I.a),p=N?.6:1;x.position.set(Math.sin(ce*.7)*.1+(l.x*d+l.z*u)*p,Math.sin(ce*1.15)*.09+l.y*p,(l.z*d-l.x*u)*p),x.rotation.set(.1+Math.sin(ce*.9)*.025+l.pitch,Math.sin(ce*.31)*.09+l.yaw+s*.5,se+Math.sin(ce*.7+1)*.05+l.roll,`XYZ`),le&&(x.position.set(0,0,0),x.rotation.set(-le.pitch,0,le.roll,`YXZ`)),w.forEach((t,n)=>{t.rotation.y+=e*(n%2?-34:34)}),T&&(T.rotation.x=Math.sin(ce*.5)*.25+c*.5);let m=ce*.9%(sf*O.length);O.forEach(e=>{let t=sf*O.length,r=((e.userData.i-n)*sf+7-m)%t;r<-14.4&&(r+=t),r>t-sf*1.6&&(r-=t),e.position.set(Math.sin(r*.09)*2.6,Math.sin(r*.13)*.7,r),e.rotation.y=Math.cos(r*.09)*.23,e.visible=r>-14&&r<46}),k.material.uniforms.uZ.value=ce*.9,f.position.set(Math.sin(I.a)*I.d+s*.5,I.y-c*.5,Math.cos(I.a)*I.d),O.forEach(e=>{let t=Ot.smoothstep(f.position.distanceTo(e.position),5.2,7.5);e.userData.m.opacity=t,t<.02&&(e.visible=!1)}),ue.set(0,N&&t?-.25:0,0),f.lookAt(ue),f.setViewOffset(j,M,-I.shift*j,t?0:N?-M*.12:-M*.02,j,M),de.copy(x.position).project(f);let h=N?t?46:32:t?92:62;ie?re.set(ae,M-oe):re.set((de.x*.5+.5)*j+Math.sin(ce*.42)*j*(N&&t?.12:.045),(de.y*.5+.5)*M+Math.sin(ce*.67)*M*.05),F.z||F.set(re.x,re.y,1),F.x=of(F.x,re.x,ie?14:2.5,e),F.y=of(F.y,re.y,ie?14:2.5,e),F.z=of(F.z,h,4,e),g.show.uniforms.uLens.value.set(F.x*g.dpr,F.y*g.dpr,F.z*g.dpr),C.k=l.morph,C.x=(de.x*.5+.5)*j*g.dpr,C.y=(de.y*.5+.5)*M*g.dpr,C.r=M*g.dpr*1.7/(f.position.distanceTo(x.position)*2*Math.tan(Ot.degToRad(f.fov/2)))}let pe=0,me=0,he=!0,ge=!1,_e=o?1e3/32:0;function ve(e){if(pe=requestAnimationFrame(ve),_e&&e-me<_e)return;if(document.documentElement.classList.contains(`jr-paused`)){me=e,P>=0&&(fe(P),P=-1,g.render(d,f,C));return}P=-1;let t=Math.min(.08,(e-me)/1e3||.016);me=e,fe(t),g.render(d,f,C)}function ye(){let e=he&&!document.hidden&&!ge&&j>1;e&&!pe?(me=performance.now(),pe=requestAnimationFrame(ve)):!e&&pe&&(cancelAnimationFrame(pe),pe=0)}new IntersectionObserver(([e])=>{he=e.isIntersecting,ye()}).observe(e),new ResizeObserver(()=>{ne(),j>1&&!ge&&g.render(d,f,C),ye()}).observe(e),document.addEventListener(`visibilitychange`,ye),l.addEventListener(`webglcontextlost`,()=>{ge=!0,ye(),c?.()});try{await document.fonts.load(`600 20px ${a}`)}catch{}return ee(r),ne(),fe(.016),g.render(d,f),e.append(l),s?.(),ye(),{setView(e){S.view(e),e!==L&&(P=4,se=(cf[e]?.[0]??0)>I.a?-.5:.5,L=e)},setDark(e){ee(e),P=Math.max(P,0),pe||g.render(d,f,C)},setPhase(e){n=e,te(),P=Math.max(P,0)},setAttitude(e,t){le=e==null?null:{roll:e,pitch:t},P=Math.max(P,0)},setRunning(e){ge=!e,ye()}}}return e.create=lf,e})({});