export const midiToHz = n => 440 * 2 ** ((n-69)/12);
export const hzToMidi = f => 69 + 12*Math.log2(f/440);
export const centsError = (f,n) => 1200*Math.log2(f/midiToHz(n));
export function noteName(n){if(!Number.isFinite(n))return '—'; n=Math.round(n);return ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][((n%12)+12)%12]+(Math.floor(n/12)-1);}
export function judge(c){const a=Math.abs(c);return a<=15?{label:'PERFECT',points:100}:a<=30?{label:'GREAT',points:80}:a<=50?{label:'GOOD',points:50}:{label:'MISS',points:0};}
// YIN: cumulative mean normalized difference, first sufficiently deep valley.
export function detectPitch(buf,sr){let mean=0;for(const v of buf)mean+=v;mean/=buf.length;let energy=0;for(const v of buf)energy+=(v-mean)**2;if(Math.sqrt(energy/buf.length)<0.008)return null;
 const max=Math.min(Math.floor(sr/65),Math.floor(buf.length/2)-1),min=Math.max(2,Math.floor(sr/1000));const d=new Float32Array(max+1);let sum=0;const len=buf.length-max;
 for(let t=1;t<=max;t++){let s=0;for(let i=0;i<len;i++){const x=buf[i]-buf[i+t];s+=x*x;}sum+=s;d[t]=sum?s*t/sum:1;}
 let t=min;while(t<max&&d[t]>=0.15)t++;if(t>=max)return null;while(t<max&&d[t+1]<d[t])t++;let refined=t;if(t>1&&t<max){const a=d[t-1],b=d[t],c=d[t+1],den=a-2*b+c;if(den)refined+=0.5*(a-c)/den;}return {hz:sr/refined,confidence:1-d[t]};}
