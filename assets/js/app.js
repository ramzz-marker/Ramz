const $=id=>document.getElementById(id);

const ipInput=$('ip'), lookupBtn=$('lookup'), result=$('result');

function setLookupStatus(msg,type=''){ $('lookupstatus').textContent=msg;
 $('lookupdot').className='dot '+type;
 }
function validIPv4(s){const p=s.split('.');
return p.length===4&&p.every(x=>/^\d{1,3}$/.test(x)&&Number(x)>=0&&Number(x)<=255)}
function validIPv6(s){return s.includes(':')&&/^[0-9a-f:]+$/i.test(s)&&s.length<=45}
lookupBtn.addEventListener('click',async()=>{
 const ip=ipInput.value.trim();

 if(!validIPv4(ip)&&!validIPv6(ip)){setLookupStatus('Masukkan alamat IPv4 atau IPv6 yang valid.','red');
return}
 lookupBtn.disabled=true;
lookupBtn.textContent='SEARCHING…';
setLookupStatus('Mengambil informasi IP…');
result.classList.remove('show');

 try{
  const res=await fetch('https://ipwho.is/'+encodeURIComponent(ip));

  if(!res.ok)throw new Error('Layanan lookup tidak merespons.');

  const d=await res.json();
if(!d.success)throw new Error(d.message||'IP tidak dapat ditemukan.');

  $('r-ip').textContent=d.ip||ip;
$('r-country').textContent=[d.country,d.country_code].filter(Boolean).join(' · ')||'—';

  $('r-city').textContent=[d.city,d.region].filter(Boolean).join(', ')||'—';
$('r-isp').textContent=d.connection?.isp||d.connection?.org||'—';

  $('r-time').textContent=d.timezone?.id||'—';
$('r-coord').textContent=(d.latitude!=null&&d.longitude!=null)?d.latitude+', '+d.longitude:'—';

  $('target').textContent=d.country||'Tidak diketahui';
result.classList.add('show');
setLookupStatus('Lookup berhasil. Lokasi bersifat perkiraan.','green');

 }
catch(e){setLookupStatus(e.message||'Lookup gagal. Coba lagi.','red')}
 finally{lookupBtn.disabled=false;
lookupBtn.textContent='SEND IP ↗'}
});

ipInput.addEventListener('keydown',e=>{if(e.key==='Enter')lookupBtn.click()});

let connected=false,started=0,timer=null;

function duration(){const n=Math.floor((Date.now()-started)/1000),h=String(Math.floor(n/3600)).padStart(2,'0'),m=String(Math.floor(n%3600/60)).padStart(2,'0'),s=String(n%60).padStart(2,'0');
$('duration').textContent=`${h}:${m}:${s}`}
$('connect').addEventListener('click',()=>{
 if(!connected){alert('Proxy belum dikonfigurasi. Tombol ini tidak dapat mengaktifkan DataImpulse dari HTML statis. Deploy backend yang mendukung outbound proxy terlebih dahulu.');
return}
 connected=false;
clearInterval(timer);
$('power').classList.remove('active');
$('connTitle').textContent='DISCONNECTED';
$('connDesc').textContent='Sesi dihentikan.';
$('connect').textContent='CONNECT';
$('connect').className='secondary';

});

$('openurl').addEventListener('click',()=>{
 let u=$('url').value.trim();
if(!u)return;
if(!/^https?:\/\//i.test(u))u='https://'+u;

 try{const parsed=new URL(u);
if(!['http:','https:'].includes(parsed.protocol))throw 0;
window.open(parsed.href,'_blank','noopener,noreferrer')}
catch(e){alert('Alamat URL tidak valid.')}
});
