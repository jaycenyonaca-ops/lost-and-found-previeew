const STORAGE_KEY = "lf_uib_preview_reports";
const SESSION_KEY = "lf_uib_preview_admin";

const demoReports = [
  {id:"LF-000101",type:"FOUND",reporter_name:"Nadia Putri",npm:"2341001",whatsapp:"081234567890",title:"Dompet hitam",description:"Dompet hitam berbahan kulit, terdapat beberapa kartu di dalamnya. Ditemukan di area perpustakaan.",location:"Perpustakaan lantai 2",date:"2026-12-02",status:"OPENED",emoji:"👛",createdAt:"2026-12-02T09:15:00"},
  {id:"LF-000102",type:"LOST",reporter_name:"Rizky Pratama",npm:"2341002",whatsapp:"081298765432",title:"Botol minum stainless",description:"Botol minum warna silver dengan stiker kecil di bagian samping. Terakhir terlihat setelah kelas.",location:"Gedung B ruang 203",date:"2026-12-01",status:"OPENED",emoji:"🥤",createdAt:"2026-12-01T13:30:00"},
  {id:"LF-000103",type:"FOUND",reporter_name:"Dina Amelia",npm:"2341003",whatsapp:"081277766655",title:"Kunci motor",description:"Satu set kunci motor dengan gantungan warna biru ditemukan di dekat parkiran.",location:"Parkiran mahasiswa",date:"2026-11-30",status:"RESOLVED",emoji:"🔑",createdAt:"2026-11-30T10:00:00",resolvedAt:"2026-12-01T10:00:00"},
  {id:"LF-000104",type:"LOST",reporter_name:"Kevin Tan",npm:"2341004",whatsapp:"081233344455",title:"Tempat pensil biru",description:"Tempat pensil kain warna biru tua, kemungkinan tertinggal di ruang kelas.",location:"Gedung A lantai 3",date:"2026-12-02",status:"OPENED",emoji:"🖊️",createdAt:"2026-12-02T15:20:00"}
];

function getReports(){
  try{
    const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(Array.isArray(saved)) return saved;
  }catch(e){}
  localStorage.setItem(STORAGE_KEY,JSON.stringify(demoReports));
  return [...demoReports];
}
function saveReports(reports){localStorage.setItem(STORAGE_KEY,JSON.stringify(reports))}
function escapeHTML(value=""){
  return String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function statusBadge(status){
  return `<span class="status ${status==="OPENED"?"status-opened":"status-resolved"}">${status}</span>`;
}
function typeLabel(type){return type==="LOST"?"Barang hilang":"Barang ditemukan"}
function reportVisual(report){
  return `<div class="report-visual"><span class="emoji">${escapeHTML(report.emoji||"📦")}</span></div>`;
}
function reportCard(report){
  return `<a class="report-card d-block" href="detail.html?id=${encodeURIComponent(report.id)}">
    ${reportVisual(report)}
    <div class="d-flex justify-content-between align-items-center gap-2 mt-3 mb-2">
      <span class="report-type">${typeLabel(report.type).toUpperCase()}</span>${statusBadge(report.status)}
    </div>
    <div class="fw-bold mb-1">${escapeHTML(report.title||report.description)}</div>
    <div class="small muted">⌖ ${escapeHTML(report.location)}</div>
  </a>`;
}
function adminReportCard(report){
  return `<div class="mobile-report">
    <div class="d-flex justify-content-between gap-2 align-items-start"><span class="small muted">${escapeHTML(report.id)}</span>${statusBadge(report.status)}</div>
    <div class="fw-bold mt-2">${typeLabel(report.type)} · ${escapeHTML(report.title||"Laporan")}</div>
    <div class="small muted mt-1">${escapeHTML(report.reporter_name)} · NPM ${escapeHTML(report.npm)}</div>
    <div class="small muted">⌖ ${escapeHTML(report.location)}</div>
    <a class="btn btn-outline-primary btn-sm w-100 mt-3" href="detail.html?id=${encodeURIComponent(report.id)}">Buka detail laporan</a>
  </div>`;
}
function seedReportsIfNeeded(){getReports()}
function renderHome(){
  const reports=getReports();
  const active=reports.filter(r=>r.status==="OPENED");
  const resolved=reports.filter(r=>r.status==="RESOLVED");
  const openedEl=document.querySelector("[data-stat-opened]");
  const resolvedEl=document.querySelector("[data-stat-resolved]");
  if(openedEl) openedEl.textContent=active.length;
  if(resolvedEl) resolvedEl.textContent=resolved.length;
  const grid=document.querySelector("[data-home-reports]");
  if(grid) grid.innerHTML=active.slice(0,3).map(r=>`<div class="col-sm-6 col-lg-4">${reportCard(r)}</div>`).join("")||`<div class="col-12"><div class="empty-state">Belum ada laporan aktif. Jadilah yang pertama membuat laporan.</div></div>`;
}
function renderListing(){
  const grid=document.querySelector("[data-report-list]");
  if(!grid)return;
  const search=(document.querySelector("#searchReports")?.value||"").toLowerCase();
  const type=document.querySelector("#filterType")?.value||"";
  const status=document.querySelector("#filterStatus")?.value||"";
  const filtered=getReports().filter(r=>{
    const text=`${r.title||""} ${r.description||""} ${r.location||""}`.toLowerCase();
    return (!search||text.includes(search))&&(!type||r.type===type)&&(!status||r.status===status);
  });
  grid.innerHTML=filtered.map(r=>`<div class="col-sm-6 col-lg-4">${reportCard(r)}</div>`).join("")||`<div class="col-12"><div class="empty-state"><div class="fs-1 mb-2">⌕</div>Tidak ada laporan yang cocok dengan pencarian.</div></div>`;
  const count=document.querySelector("[data-result-count]");
  if(count)count.textContent=`${filtered.length} laporan`;
}
function renderDetail(){
  const target=document.querySelector("[data-report-detail]");
  if(!target)return;
  const id=new URLSearchParams(location.search).get("id");
  const report=getReports().find(r=>r.id===id);
  if(!report){
    target.innerHTML=`<div class="empty-state">Laporan tidak ditemukan. <a href="reports.html">Kembali ke daftar laporan</a></div>`;
    return;
  }
  target.innerHTML=`
   <div class="col-lg-7"><div class="report-visual" style="height:min(520px,65vw)"><span class="emoji" style="font-size:7rem">${escapeHTML(report.emoji||"📦")}</span></div></div>
   <div class="col-lg-5">
    <div class="d-flex align-items-center gap-2 mb-3"><span class="report-type">${typeLabel(report.type).toUpperCase()}</span>${statusBadge(report.status)}</div>
    <h1 class="page-heading">${escapeHTML(report.title||"Detail barang")}</h1>
    <p class="muted">${escapeHTML(report.description)}</p>
    <div class="surface p-3 my-4"><div class="small muted">Lokasi</div><div class="fw-bold mb-3">${escapeHTML(report.location)}</div><div class="small muted">Tanggal kejadian</div><div class="fw-semibold">${escapeHTML(report.date||"Tidak disebutkan")}</div><hr><div class="small muted">Nomor laporan</div><div class="fw-semibold">${escapeHTML(report.id)}</div></div>
    <div class="alert alert-primary border-0 rounded-4 small">Merasa barang ini milikmu? Hubungi pengelola Lost and Found melalui bagian kemahasiswaan/kontak resmi kampus untuk proses verifikasi. Data kontak pelapor tidak ditampilkan secara publik.</div>
   </div>`;
}
function renderAdminDashboard(){
  if(!document.querySelector("[data-admin-dashboard]"))return;
  const reports=getReports();
  const stats={
    all:reports.length,
    opened:reports.filter(r=>r.status==="OPENED").length,
    resolved:reports.filter(r=>r.status==="RESOLVED").length,
    lost:reports.filter(r=>r.type==="LOST").length,
    found:reports.filter(r=>r.type==="FOUND").length
  };
  Object.entries(stats).forEach(([key,value])=>{
    const el=document.querySelector(`[data-admin-stat="${key}"]`);
    if(el)el.textContent=value;
  });
  const table=document.querySelector("[data-admin-latest]");
  if(table){
    table.innerHTML=reports.slice().reverse().slice(0,5).map(r=>`<tr><td>${typeLabel(r.type)}</td><td>${escapeHTML(r.title||r.description)}</td><td>${escapeHTML(r.location)}</td><td>${statusBadge(r.status)}</td><td><a href="detail.html?id=${encodeURIComponent(r.id)}">Detail →</a></td></tr>`).join("")||`<tr><td colspan="5" class="text-center muted py-4">Belum ada laporan.</td></tr>`;
  }
  const cards=document.querySelector("[data-admin-latest-mobile]");
  if(cards)cards.innerHTML=reports.slice().reverse().slice(0,5).map(adminReportCard).join("")||`<div class="text-center muted py-3">Belum ada laporan.</div>`;
}
function renderAdminReports(){
  const table=document.querySelector("[data-admin-report-table]");
  if(!table)return;
  const status=document.querySelector("#adminFilterStatus")?.value||"";
  const type=document.querySelector("#adminFilterType")?.value||"";
  const reports=getReports().filter(r=>(!status||r.status===status)&&(!type||r.type===type)).slice().reverse();
  table.innerHTML=reports.map(r=>`<tr><td>${escapeHTML(r.id)}</td><td>${typeLabel(r.type)}</td><td>${escapeHTML(r.reporter_name)}<div class="small muted">${escapeHTML(r.npm)}</div></td><td>${escapeHTML(r.title||r.description)}</td><td>${escapeHTML(r.location)}</td><td>${statusBadge(r.status)}</td><td><a href="detail.html?id=${encodeURIComponent(r.id)}">Buka →</a></td></tr>`).join("")||`<tr><td colspan="7" class="text-center muted py-4">Tidak ada laporan.</td></tr>`;
  const cards=document.querySelector("[data-admin-report-cards]");
  if(cards)cards.innerHTML=reports.map(adminReportCard).join("")||`<div class="text-center muted py-3">Tidak ada laporan.</div>`;
}
function renderAdminDetail(){
  const target=document.querySelector("[data-admin-detail]");
  if(!target)return;
  const id=new URLSearchParams(location.search).get("id");
  const reports=getReports();
  const report=reports.find(r=>r.id===id);
  if(!report){target.innerHTML=`<div class="empty-state">Laporan tidak ditemukan. <a href="reports.html">Kembali</a></div>`;return;}
  target.innerHTML=`
  <div class="row g-3">
   <div class="col-lg-6"><div class="admin-panel">
    <div class="report-visual mb-3" style="height:320px"><span class="emoji" style="font-size:6rem">${escapeHTML(report.emoji||"📦")}</span></div>
    <div class="d-flex align-items-center gap-2 mb-2"><span class="fw-bold">${typeLabel(report.type)}</span>${statusBadge(report.status)}</div>
    <h2 class="h4 fw-bold">${escapeHTML(report.title||"Laporan barang")}</h2>
    <p>${escapeHTML(report.description)}</p><div class="small muted">Lokasi</div><div class="fw-semibold mb-3">${escapeHTML(report.location)}</div>
    <div class="small muted">Tanggal kejadian</div><div>${escapeHTML(report.date||"Tidak disebutkan")}</div>
   </div></div>
   <div class="col-lg-6">
    <div class="admin-panel mb-3"><h2 class="h5 fw-bold mb-3">Data pelapor (privat)</h2>
     <div class="small muted">Nama lengkap</div><div class="fw-semibold mb-3">${escapeHTML(report.reporter_name)}</div>
     <div class="small muted">NPM</div><div class="fw-semibold mb-3">${escapeHTML(report.npm)}</div>
     <div class="small muted">WhatsApp</div><div class="fw-semibold mb-3">${escapeHTML(report.whatsapp)}</div>
     <a class="btn btn-success w-100" target="_blank" rel="noopener" href="https://wa.me/${escapeHTML((report.whatsapp||"").replace(/\D/g,"").replace(/^0/,"62"))}">Hubungi via WhatsApp</a>
    </div>
    <div class="admin-panel"><h2 class="h5 fw-bold mb-3">Perbarui status</h2>
     <label class="form-label" for="newStatus">Status laporan</label><select class="form-select mb-3" id="newStatus"><option value="OPENED" ${report.status==="OPENED"?"selected":""}>OPENED</option><option value="RESOLVED" ${report.status==="RESOLVED"?"selected":""}>RESOLVED</option></select>
     <button class="btn btn-primary w-100" id="saveStatus">Simpan status</button>
     <button class="btn btn-outline-danger w-100 mt-2" id="deleteReport">Hapus laporan demo</button>
     <div class="small muted mt-3">Preview: perubahan status tersimpan di browser ini. Aturan penghapusan otomatis akan diterapkan di backend Laravel.</div>
    </div>
   </div>
  </div>`;
  document.querySelector("#saveStatus").addEventListener("click",()=>{
    const newStatus=document.querySelector("#newStatus").value;
    const latest=getReports().map(r=>r.id===id?{...r,status:newStatus,resolvedAt:newStatus==="RESOLVED"?new Date().toISOString():null}:r);
    saveReports(latest);renderAdminDetail();alert("Status laporan demo berhasil diperbarui.");
  });
  document.querySelector("#deleteReport").addEventListener("click",()=>{
    if(!confirm("Hapus laporan demo ini dari browser?"))return;
    saveReports(getReports().filter(r=>r.id!==id));location.href="reports.html";
  });
}
function initCreateForm(){
  const form=document.querySelector("#reportForm");
  if(!form)return;
  const input=document.querySelector("#photo");
  input?.addEventListener("change",()=>{
    const file=input.files?.[0],preview=document.querySelector("#photoPreview");
    if(!file){preview.classList.add("d-none");return}
    if(!file.type.startsWith("image/")){alert("Pilih file gambar.");input.value="";return}
    const reader=new FileReader();
    reader.onload=e=>{preview.src=e.target.result;preview.classList.remove("d-none")};
    reader.readAsDataURL(file);
  });
  form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const fd=new FormData(form),reports=getReports();
    const next=reports.reduce((max,r)=>Math.max(max,parseInt((r.id||"").replace(/\D/g,""))||0),101)+1;
    const report={
      id:"LF-"+String(next).padStart(6,"0"),
      type:fd.get("type"),
      reporter_name:fd.get("reporter_name"),
      npm:fd.get("npm"),
      whatsapp:fd.get("whatsapp"),
      title:fd.get("title"),
      description:fd.get("description"),
      location:fd.get("location"),
      date:fd.get("date"),
      status:"OPENED",
      emoji:fd.get("type")==="LOST"?"🔎":"📦",
      createdAt:new Date().toISOString()
    };
    reports.push(report);saveReports(reports);
    location.href="detail.html?id="+encodeURIComponent(report.id)+"&created=1";
  });
}
function initAdminLogin(){
  const form=document.querySelector("#adminLoginForm");
  if(!form)return;
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const email=form.email.value.trim(),password=form.password.value;
    if(email==="admin@uibi.ac.id"&&password==="admin123"){
      sessionStorage.setItem(SESSION_KEY,"yes");location.href="index.html";
    }else{
      const msg=document.querySelector("#loginError");msg.textContent="Email atau password demo tidak sesuai.";msg.classList.remove("d-none");
    }
  });
}
function protectAdmin(){
  if(document.body.dataset.adminPage==="true"&&sessionStorage.getItem(SESSION_KEY)!=="yes"){
    location.href="login.html";
  }
  document.querySelectorAll("[data-admin-logout]").forEach(btn=>btn.addEventListener("click",()=>{
    sessionStorage.removeItem(SESSION_KEY);location.href="login.html";
  }));
}
document.addEventListener("DOMContentLoaded",()=>{
  seedReportsIfNeeded();
  renderHome();renderListing();renderDetail();
  renderAdminDashboard();renderAdminReports();renderAdminDetail();
  initCreateForm();initAdminLogin();protectAdmin();
  document.querySelectorAll("[data-filter-change]").forEach(el=>el.addEventListener("input",renderListing));
  document.querySelectorAll("[data-admin-filter]").forEach(el=>el.addEventListener("change",renderAdminReports));
  if(new URLSearchParams(location.search).get("created")==="1"){
    const notice=document.querySelector("[data-created-notice]");
    if(notice)notice.classList.remove("d-none");
  }
});
