/* ============================================================
   CalculusLab — shared behaviour
   ============================================================ */
(function(){
  'use strict';
  const BASE = document.body.dataset.base || '';
  const ROLE = document.body.dataset.role || 'guest';
  const PAGE = document.body.dataset.page || '';
  const brandImage = '<img src="'+BASE+'assets/img/site-logo.png" alt="">';

  /* ---------------- icons ---------------- */
  const P = {
    home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    check:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>',
    clip:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    alert:'<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    layers:'<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    chat:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"/>',
    user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>',
    logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    attach:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowleft:'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
    chevdown:'<path d="m6 9 6 6 6-6"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    trash:'<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 19v3"/>',
    pin:'<path d="M12 17v5"/><path d="M9 10.8V4h6v6.8l2 3.2H7z"/>',
    play:'<path d="m5 3 14 9-14 9z"/>',
    spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
    star:'<path d="m12 2 3 6.3 6.9 1-5 4.9 1.2 6.8-6.1-3.2-6.1 3.2L7.1 14.2l-5-4.9 6.9-1z"/>',
    scroll:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>'
  };
  function icon(n, cls){
    return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||P.spark)+'</svg>';
  }
  function escapeHTML(value){
    return String(value).replace(/[&<>"']/g, char=>({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    })[char]);
  }
  window.icon = icon;

  /* ---------------- doodles ---------------- */
  const O = 'stroke="#1E1723" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const D = {
    sun:'<svg viewBox="0 0 74 74" fill="none"><g '+O+'><circle cx="37" cy="37" r="16" fill="#FFE9A8"/><path d="M37 8v8M37 58v8M8 37h8M58 37h8M16 16l6 6M52 52l6 6M16 58l6-6M52 22l6-6"/><path d="M31 35c1-1 3-1 4 0M40 35c1-1 3-1 4 0M32 42c3 2 7 2 10 0" stroke-width="2.2"/></g></svg>',
    rainbow:'<svg viewBox="0 0 96 72" fill="none"><g '+O+'><path d="M10 60a38 38 0 0 1 76 0" stroke="#FF9BC1" stroke-width="7"/><path d="M20 60a28 28 0 0 1 56 0" stroke="#FFC9DE" stroke-width="7"/><path d="M30 60a18 18 0 0 1 36 0" stroke="#A9DCFC" stroke-width="7"/><ellipse cx="14" cy="60" rx="11" ry="7" fill="#fff"/><ellipse cx="82" cy="60" rx="11" ry="7" fill="#fff"/></g></svg>',
    star:'<svg viewBox="0 0 60 60" fill="none"><path d="m30 4 6.6 13.9 15.2 2.1-11 10.9 2.7 15.2L30 39l-13.5 7.1 2.7-15.2-11-10.9 15.2-2.1z" fill="#FFE9A8" '+O+'/></svg>',
    cloud:'<svg viewBox="0 0 86 54" fill="none"><path d="M18 42a13 13 0 0 1-1-26 17 17 0 0 1 32-6 13 13 0 0 1 20 12 12 12 0 0 1-3 20z" fill="#fff" '+O+'/><path d="M26 34c3-1 6-1 9 0M52 34c3-1 6-1 9 0" stroke-width="2.2"/><path d="M16 50l-3 4M30 50l-3 4" stroke-width="2"/></svg>',
    bolt:'<svg viewBox="0 0 50 66" fill="none"><path d="M29 3 7 38h14l-4 25 24-36H26z" fill="#FFD3E2" '+O+'/></svg>',
    banana:'<svg viewBox="0 0 84 56" fill="none"><path d="M8 10c6 26 26 40 52 34 8-2 14-7 16-13-12 5-26 5-38-2C26 22 19 15 16 7z" fill="#FFE9A8" '+O+'/><path d="M8 10l5-5M76 31l3-5" stroke-width="2.2"/></svg>',
    egg:'<svg viewBox="0 0 54 66" fill="none"><path d="M27 4c10 0 21 20 21 34a21 21 0 0 1-42 0C6 24 17 4 27 4z" fill="#FFF6DA" '+O+'/><path d="M19 38c1-1 3-1 4 0M31 38c1-1 3-1 4 0M23 46c2 2 6 2 8 0" stroke-width="2.1"/></svg>',
    sparkle:'<svg viewBox="0 0 40 40" fill="none"><path d="M20 3c1 9 4 12 13 13-9 1-12 4-13 13-1-9-4-12-13-13 9-1 12-4 13-13z" fill="#FFC9DE" '+O+'/></svg>',
    squiggle:'<svg viewBox="0 0 90 26" fill="none"><path d="M3 17c8-14 16 10 24-1s16 9 24-2 14 8 20 1" stroke="#FF55B1" stroke-width="4" stroke-linecap="round"/></svg>',
    arrowcurve:'<svg viewBox="0 0 70 56" fill="none"><path d="M8 8c24 2 34 16 34 34" '+O+'/><path d="m34 34 8 8 8-8" '+O+'/></svg>',
    pencil:'<svg viewBox="0 0 72 30" fill="none"><g '+O+'><path d="M6 24 62 6l4 12L10 28z" fill="#FFC9DE"/><path d="m10 28-6-1 5-5"/></g></svg>'
  };
  document.querySelectorAll('[data-doodle]').forEach(el=>{
    const d = D[el.getAttribute('data-doodle')];
    if (d) el.innerHTML = d;
  });

  /* ---------------- shell ---------------- */
  const USERS = {
    student:{name:'Trần Bảo Long', short:'BL', role:'Sinh viên', code:'2551100001', av:'pink'},
    teacher:{name:'TS. Nguyễn Minh Anh', short:'MA', role:'Giảng viên', code:'GV0042', av:'lav'},
    admin:{name:'Phạm Quốc Hưng', short:'QH', role:'Quản trị viên', code:'ADMIN01', av:'blue'}
  };
  const SECTION = {
    lesson:'Học tập', practice:'Học tập', flashcards:'Học tập', 'student-dashboard':'Tiến độ', chat:'Trao đổi', notifications:'Trao đổi',
    'teacher-dashboard':'Giảng dạy', grading:'Giảng dạy', editor:'Giảng dạy',
    'admin-dashboard':'Quản trị', 'admin-users':'Quản trị', 'admin-courses':'Quản trị'
  };
  const TITLE = {
    home:'Trang chủ', courses:'Khóa học', gallery:'Gallery đồ thị', auth:'Đăng nhập & Đăng ký',
    'student-dashboard':'Bảng điểm & tiến độ', lesson:'Bài giảng', practice:'Luyện tập', flashcards:'Flashcard',
    chat:'Trò chuyện', notifications:'Thông báo & trạng thái', 'teacher-dashboard':'Thống kê lớp học', grading:'Chấm bài', editor:'Soạn bài giảng',
    'admin-dashboard':'Bảng điều khiển', 'admin-users':'Quản lý tài khoản', 'admin-courses':'Khóa học & chương'
  };
  const NAV = {
    student:[
      {group:'Học tập', links:[['lesson','Bài giảng','book'],['practice','Luyện tập','pen'],['flashcards','Flashcard','layers']]},
      {group:'Tiến độ', links:[['student-dashboard','Bảng điểm & tiến độ','chart']]},
      {group:'Trao đổi', links:[['chat','Trò chuyện','chat',1]]}
    ],
    teacher:[
      {group:'Giảng dạy', links:[['teacher-dashboard','Thống kê lớp','chart'],['grading','Chấm bài','check',3],['editor','Soạn bài giảng','edit']]},
      {group:'Trao đổi', links:[['chat','Trò chuyện','chat',2]]}
    ],
    admin:[
      {group:'Quản trị', links:[['admin-dashboard','Bảng điều khiển','grid'],['admin-users','Quản lý tài khoản','users',2],['admin-courses','Khóa học & chương','layers']]}
    ]
  };

  function guestTop(){
    const links = PAGE==='home'
      ? [['home','Trang chủ'],['courses','Khóa học']]
      : [['home','Trang chủ'],['courses','Khóa học'],['gallery','Gallery']];
    return '<header class="topbar"><div class="topbar-in">'+
      '<a class="brand" href="'+BASE+'screens/home.html"><span class="brand-mark">'+brandImage+'</span><span class="brand-name">CalculusLab</span></a>'+
      '<nav class="navpills">'+links.map(l=>'<a href="'+BASE+'screens/'+l[0]+'.html" class="'+(PAGE===l[0]?'active':'')+'">'+l[1]+'</a>').join('')+'</nav>'+
      '<div class="topbar-right"><a class="btn btn--ghost btn--sm" href="'+BASE+'screens/auth.html">Đăng nhập</a><a class="btn btn--hot btn--sm" href="'+BASE+'screens/auth.html#register">Đăng ký</a></div>'+
      '</div></header>';
  }
  function appTop(){
    const u = USERS[ROLE];
    return '<header class="topbar"><div class="topbar-in">'+
      '<a class="brand" href="'+BASE+'screens/home.html"><span class="brand-mark">'+brandImage+'</span><span class="brand-name">CalculusLab</span></a>'+
      '<div class="crumbs"><span class="badge pill pill--sm">'+(SECTION[PAGE]||'Lớp học')+'</span><span class="muted small">/ '+(TITLE[PAGE]||'')+'</span></div>'+
      '<div class="topbar-right">'+
        '<a class="iconbtn iconbtn--dot" href="'+BASE+'screens/notifications.html" aria-label="Thông báo">'+icon('bell')+'</a>'+
        '<div class="userchip"><span class="avatar avatar--'+u.av+'">'+u.short+'</span><span class="uname hide-sm">'+u.name+'</span>'+icon('chevdown')+'</div>'+
      '</div></div></header>';
  }
  function sidebar(){
    const u = USERS[ROLE];
    let html = '<div class="sb-user"><span class="avatar avatar--'+u.av+'">'+u.short+'</span><div><strong>'+u.name+'</strong><span>'+u.role+' · '+u.code+'</span></div></div>';
    (NAV[ROLE]||[]).forEach(g=>{
      html += '<div class="sb-group"><div class="sb-title">'+g.group+'</div>';
      g.links.forEach(l=>{
        html += '<a class="sb-link '+(PAGE===l[0]?'active':'')+'" href="'+BASE+'screens/'+l[0]+'.html">'+icon(l[2])+'<span>'+l[1]+'</span>'+(l[3]?'<span class="tag">'+l[3]+'</span>':'')+'</a>';
      });
      html += '</div>';
    });
    html += '<div class="sb-foot"><a href="'+BASE+'screens/home.html">← Về trang công khai</a><br>CalculusLab v1.0 · CSE122</div>';
    return html;
  }
  function footer(){
    return '<footer class="footer"><div class="footer-in">'+
      '<a class="brand" href="'+BASE+'screens/home.html"><span class="brand-mark">'+brandImage+'</span><span class="brand-name">CalculusLab</span></a>'+
      '<div><p>CalculusLab — Hệ thống hỗ trợ dạy &amp; học Toán cao cấp. Sản phẩm nguyên mẫu cho bài tập lớn CSE122 · Nhóm 3 sinh viên · Dữ liệu giả lập.</p></div>'+
      '<nav class="fnav"><a href="'+BASE+'screens/home.html">Trang chủ</a><a href="'+BASE+'screens/courses.html">Khóa học</a><a href="'+BASE+'screens/gallery.html">Gallery</a><a href="'+BASE+'pages/sitemap.html">Tài liệu thiết kế</a></nav>'+
      '</div></footer>';
  }
  if (ROLE !== 'docs' && ROLE !== 'bare'){
    const tb = document.getElementById('topbar');
    if (tb) tb.innerHTML = (ROLE==='guest') ? guestTop() : appTop();
    const sb = document.getElementById('sidebar');
    if (sb) sb.innerHTML = sidebar();
    if (ROLE==='guest' && document.body.dataset.footer !== 'off'){
      const f = document.createElement('div'); f.innerHTML = footer(); document.body.appendChild(f.firstElementChild);
    }
  }
  if (ROLE === 'docs'){
    const links = [['sitemap','Sitemap'],['user-flow','User Flow'],['inventory','Screen Inventory'],['wireframes','Wireframe'],['mockups','Desktop Mockup'],['responsive','Responsive'],['ui-guidelines','UI Guidelines'],['states','States']];
    const tb = document.getElementById('topbar');
    if (tb) tb.innerHTML = '<header class="topbar"><div class="topbar-in">'+
      '<a class="brand" href="'+BASE+'screens/home.html"><span class="brand-mark">'+brandImage+'</span><span class="brand-name">CalculusLab<small>Design system</small></span></a>'+
      '<nav class="docsnav">'+links.map(l=>'<a href="'+BASE+'pages/'+l[0]+'.html" class="'+(PAGE===l[0]?'active':'')+'">'+l[1]+'</a>').join('')+'</nav>'+
      '<div class="topbar-right"><a class="btn btn--hot btn--sm" href="'+BASE+'screens/home.html">Mở prototype '+icon('arrow')+'</a></div>'+
      '</div></header>';
  }

  /* ---------------- generic tabs / filters ---------------- */
  document.querySelectorAll('[data-tabs]').forEach(group=>{
    const targetSel = group.getAttribute('data-tabs');
    group.querySelectorAll('[data-tab]').forEach(btn=>{
      btn.addEventListener('click',()=>{
        group.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active', b===btn));
        const val = btn.getAttribute('data-tab');
        document.querySelectorAll(targetSel).forEach(item=>{
          if (item.hasAttribute('data-tab-item')){
            item.classList.toggle('hide', val!=='all' && item.getAttribute('data-tab-item')!==val);
          }
        });
      });
    });
  });

  /* ---------------- lesson graph ---------------- */
  function initGraph(){
    const svg = document.getElementById('graph');
    if (!svg) return;
    const W=640,H=340, xmin=-6.4,xmax=6.4, ymin=-2.3,ymax=2.3;
    const sx = x => (x-xmin)/(xmax-xmin)*W;
    const sy = y => H - (y-ymin)/(ymax-ymin)*H;
    const f = x => Math.sin(x);
    const df = x => Math.cos(x);
    const el = id => document.getElementById(id);

    function draw(){
      const x0 = parseFloat(el('x0').value);
      const n = parseInt(el('n').value,10);
      const showTan = el('tgTan').checked, showRie = el('tgRie').checked, showArea = el('tgArea').checked;
      el('x0v').textContent = x0.toFixed(1);
      el('nv').textContent = n;
      let s = '<defs><linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFA5C6" stop-opacity=".55"/><stop offset="1" stop-color="#FFA5C6" stop-opacity=".12"/></linearGradient></defs>';
      s += '<rect width="'+W+'" height="'+H+'" fill="#fff"/>';
      for(let gx=-6;gx<=6;gx++) s+='<line class="gridline" x1="'+sx(gx)+'" y1="0" x2="'+sx(gx)+'" y2="'+H+'"/>';
      s += '<line x1="0" y1="'+sy(0)+'" x2="'+W+'" y2="'+sy(0)+'" stroke="#D9CBD2" stroke-width="1.6"/>';
      s += '<line x1="'+sx(0)+'" y1="0" x2="'+sx(0)+'" y2="'+H+'" stroke="#D9CBD2" stroke-width="1.6"/>';
      // curve
      let d='';
      for(let i=0;i<=W;i+=2){ const x=xmin+i/W*(xmax-xmin); const y=f(x); d += (i===0?'M':'L')+sx(x).toFixed(1)+' '+sy(y).toFixed(1)+' '; }
      s += '<path d="'+d+'" fill="none" stroke="#FF55B1" stroke-width="3.4" stroke-linecap="round"/>';
      // area / riemann between 0 and x0
      const a=Math.min(0,x0), b=Math.max(0,x0);
      if (showArea && b-a>0.001){
        s += '<path d="'+('M'+sx(a)+' '+sy(0)+' L'+sx(a)+' '+sy(f(a))+' ') + (function(){let p='';for(let i=1;i<=60;i++){const x=a+(b-a)*i/60;p+='L'+sx(x).toFixed(1)+' '+sy(f(x)).toFixed(1)+' ';}return p;})() + 'L'+sx(b)+' '+sy(0)+' Z" fill="url(#areaG)"/>';
      }
      if (showRie && b-a>0.001){
        const w=(b-a)/n;
        for(let i=0;i<n;i++){
          const x=a+i*w; const h=f(x+w/2);
          const yTop=sy(h), yBot=sy(0);
          s += '<rect x="'+sx(x)+'" y="'+Math.min(yTop,yBot)+'" width="'+(sx(x+w)-sx(x)) +'" height="'+Math.abs(yBot-yTop)+'" fill="#C9B8F5" fill-opacity=".35" stroke="#A48EE0" stroke-width=".8"/>';
        }
      }
      // point + tangent
      const px=sx(x0), py=sy(f(x0)), k=df(x0);
      if (showTan){
        const x1=x0-2.2,x2=x0+2.2;
        s += '<line x1="'+sx(x1)+'" y1="'+sy(f(x0)-k*2.2)+'" x2="'+sx(x2)+'" y2="'+sy(f(x0)+k*2.2)+'" stroke="#79C9FA" stroke-width="3" stroke-linecap="round"/>';
      }
      s += '<line x1="'+px+'" y1="'+sy(0)+'" x2="'+px+'" y2="'+py+'" stroke="#1E1723" stroke-opacity=".2" stroke-dasharray="3 4"/>';
      s += '<circle cx="'+px+'" cy="'+py+'" r="7" fill="#fff" stroke="#FF55B1" stroke-width="3.4"/>';
      s += '<circle cx="'+px+'" cy="'+py+'" r="2.6" fill="#FF55B1"/>';
      // labels
      s += '<text class="axislabel" x="'+(W-14)+'" y="'+(sy(0)-8)+'">x</text><text class="axislabel" x="'+(sx(0)+8)+'" y="14">y</text>';
      s += '<text class="axislabel" x="'+(px+10)+'" y="'+(py-12)+'" fill="#C22F4A">x₀ = '+x0.toFixed(1)+'</text>';
      svg.innerHTML = s;

      // readouts
      el('rFx').textContent = 'f('+x0.toFixed(2)+') = '+f(x0).toFixed(2);
      el('rDf').textContent = 'f′('+x0.toFixed(2)+') = '+k.toFixed(2);
      el('rTan').textContent = 'y = '+k.toFixed(2)+'(x − '+x0.toFixed(2)+') + '+f(x0).toFixed(2);
      let sum=0; const N=400, aa=Math.min(0,x0), bb=Math.max(0,x0);
      for(let i=0;i<N;i++){ const x=aa+(bb-aa)*(i+.5)/N; sum += f(x); }
      el('rInt').textContent = '∫ ≈ '+(Math.sign(x0)*(bb-aa)*sum/N).toFixed(3);
    }
    ['x0','n','tgTan','tgRie','tgArea'].forEach(id=>{
      const e=el(id); if(e) e.addEventListener('input',draw);
    });
    draw();
  }

  /* ---------------- flashcards ---------------- */
  function initFlash(){
    const card = document.getElementById('flipcard');
    if (!card) return;
    const front = document.getElementById('fq'), back = document.getElementById('fa'), ex = document.getElementById('fex');
    const data = [
      {tag:'Đạo hàm', q:'(xⁿ)′ = ?', a:'n·xⁿ⁻¹', ex:'Ví dụ: (x⁵)′ = 5x⁴'},
      {tag:'Đạo hàm', q:'(sin x)′ = ?', a:'cos x', ex:'Hàm hợp: (sin 3x)′ = 3cos 3x'},
      {tag:'Đạo hàm', q:'(eˣ)′ = ?', a:'eˣ', ex:'Tổng quát: (eᵘ)′ = u′·eᵘ'},
      {tag:'Đạo hàm', q:'(u·v)′ = ?', a:'u′v + uv′', ex:'(x·sin x)′ = sin x + x cos x'},
      {tag:'Tích phân', q:'∫ xⁿ dx = ?', a:'xⁿ⁺¹/(n+1) + C', ex:'∫ x² dx = x³/3 + C'},
      {tag:'Tích phân', q:'∫ (1/x) dx = ?', a:'ln|x| + C', ex:'Nhớ dấu giá trị tuyệt đối.'},
      {tag:'Tích phân', q:'Công thức từng phần', a:'∫u dv = uv − ∫v du', ex:'∫x·eˣdx = eˣ(x−1) + C'},
      {tag:'Giới hạn', q:'lim(sin x)/x khi x→0', a:'1', ex:'Dùng để tính lim(tan x)/x.'},
      {tag:'Giới hạn', q:'lim(1 + 1/n)ⁿ khi n→∞', a:'e ≈ 2,718', ex:'Cơ sở định nghĩa số e.'},
      {tag:'Chuỗi', q:'Σ 1/nᵖ hội tụ khi nào?', a:'p > 1', ex:'Σ1/n phân kỳ (p = 1), Σ1/n² hội tụ.'}
    ];
    let i=0, known=new Set([0,1,2,3]);
    const tag=document.getElementById('ftag');
    function render(){
      card.classList.remove('flipped');
      const d=data[i];
      tag.textContent=d.tag; front.textContent=d.q; back.textContent=d.a; ex.textContent=d.ex;
      document.getElementById('fidx').textContent='Thẻ '+(i+1)+'/'+data.length;
      document.getElementById('fprog').textContent=known.size+'/'+data.length+' thẻ đã thuộc';
      document.getElementById('fbar').style.width=(known.size/data.length*100)+'%';
      document.getElementById('fcount').textContent='Đã thuộc '+known.size+'/'+data.length;
      const kb=document.getElementById('fknown');
      kb.textContent = known.has(i) ? '✓ Đã thuộc' : 'Đánh dấu đã thuộc';
      kb.classList.toggle('btn--mint', known.has(i));
    }
    card.addEventListener('click',()=>card.classList.toggle('flipped'));
    document.getElementById('fflip').addEventListener('click',e=>{e.stopPropagation();card.classList.toggle('flipped');});
    document.getElementById('fnext').addEventListener('click',e=>{e.stopPropagation();i=(i+1)%data.length;render();});
    document.getElementById('fprev').addEventListener('click',e=>{e.stopPropagation();i=(i-1+data.length)%data.length;render();});
    document.getElementById('fknown').addEventListener('click',e=>{e.stopPropagation(); known.has(i)?known.delete(i):known.add(i); render();});
    render();
  }

  /* ---------------- practice ---------------- */
  function initPractice(){
    const opts=document.querySelectorAll('.option[data-opt]');
    if(!opts.length) return;
    let chosen=null;
    const result=document.getElementById('presult');
    const solution=document.getElementById('psolution');
    const stepButtons=document.querySelectorAll('[data-stepbtn]');
    const steps=[...document.querySelectorAll('.step-card')];
    let currentStep=0;
    function renderStep(){
      steps.forEach((step,index)=>{
        step.classList.toggle('active',index===currentStep);
        step.classList.toggle('done',index<currentStep);
      });
      document.querySelectorAll('.step-pill').forEach((pill,index)=>{
        pill.classList.toggle('active',index===currentStep);
        pill.classList.toggle('done',index<currentStep);
        if(index===currentStep) pill.setAttribute('aria-current','step');
        else pill.removeAttribute('aria-current');
      });
      document.getElementById('stepnow').textContent=currentStep+1;
      stepButtons.forEach(button=>{
        button.disabled=(button.dataset.stepbtn==='prev' && currentStep===0) ||
          (button.dataset.stepbtn==='next' && currentStep===steps.length-1);
      });
    }
    opts.forEach(o=>o.addEventListener('click',()=>{
      opts.forEach(x=>x.classList.remove('selected'));
      o.classList.add('selected'); chosen=o.getAttribute('data-opt');
      opts.forEach(x=>x.setAttribute('aria-pressed',String(x===o)));
      opts.forEach(x=>x.classList.remove('correct','wrong'));
      result.classList.add('hide');
      solution.classList.add('hide');
    }));
    const check=document.getElementById('pcheck');
    if(check) check.addEventListener('click',()=>{
      if(chosen===null){
        result.textContent='Hãy chọn một đáp án trước khi kiểm tra.';
        result.className='note note--error';
        return;
      }
      const correct=chosen==='C';
      opts.forEach(o=>{
        o.classList.remove('correct','wrong');
        if(correct && o.getAttribute('data-opt')==='C') o.classList.add('correct');
        else if(o.getAttribute('data-opt')===chosen) o.classList.add(correct?'correct':'wrong');
      });
      result.textContent=correct
        ?'Chính xác! Đáp án C = 4. Dạng 0/0 được khử bằng hằng đẳng thức hiệu hai bình phương.'
        :'Chưa chính xác. Đáp án đúng là C = 4. Hãy xem lời giải từng bước để hiểu cách biến đổi.';
      result.className='note '+(correct?'note--success':'note--error');
      solution.classList.remove('hide');
    });
    document.getElementById('pshow').addEventListener('click',()=>{
      solution.classList.remove('hide');
      solution.scrollIntoView({behavior:'smooth',block:'center'});
    });
    document.getElementById('preset').addEventListener('click',()=>{
      chosen=null;
      opts.forEach(option=>{
        option.classList.remove('selected','correct','wrong');
        option.setAttribute('aria-pressed','false');
      });
      result.className='note hide';
      result.textContent='';
      solution.classList.add('hide');
      currentStep=0;
      renderStep();
    });
    stepButtons.forEach(b=>b.addEventListener('click',()=>{
      currentStep+=b.dataset.stepbtn==='next'?1:-1;
      currentStep=Math.max(0,Math.min(steps.length-1,currentStep));
      renderStep();
    }));
    opts.forEach(option=>option.setAttribute('aria-pressed','false'));
    renderStep();
  }

  /* ---------------- demo authentication ---------------- */
  function initAuth(){
    const loginForm=document.getElementById('loginForm');
    const registerForm=document.getElementById('registerForm');
    if(!loginForm && !registerForm) return;
    const demoUsers={
      'student@calculuslab.edu.vn':'student-dashboard',
      'teacher@calculuslab.edu.vn':'teacher-dashboard',
      'admin@calculuslab.edu.vn':'admin-dashboard'
    };
    if(loginForm){
      loginForm.addEventListener('submit',event=>{
        event.preventDefault();
        const email=document.getElementById('email').value.trim().toLowerCase();
        const password=document.getElementById('pw').value;
        const error=document.getElementById('loginError');
        if(password!=='123456' || !demoUsers[email]){
          error.textContent='Email hoặc mật khẩu không đúng. Dùng một tài khoản demo với mật khẩu 123456.';
          error.classList.remove('hide');
          return;
        }
        error.classList.add('hide');
        window.location.href=BASE+'screens/'+demoUsers[email]+'.html';
      });
    }
    if(registerForm){
      const password=document.getElementById('registerPassword');
      const confirm=document.getElementById('registerConfirm');
      const feedback=document.getElementById('registerFeedback');
      registerForm.addEventListener('submit',event=>{
        event.preventDefault();
        if(password.value!==confirm.value){
          confirm.setCustomValidity('Mật khẩu xác nhận chưa khớp.');
          confirm.reportValidity();
          return;
        }
        confirm.setCustomValidity('');
        feedback.textContent='Thông tin hợp lệ. Bản prototype chưa kết nối máy chủ nên tài khoản chưa được tạo hoặc lưu.';
        feedback.className='note note--success';
      });
      [password,confirm].forEach(input=>input.addEventListener('input',()=>{
        confirm.setCustomValidity('');
        feedback.classList.add('hide');
      }));
    }
    const forgot=document.querySelector('[data-forgot-password]');
    if(forgot) forgot.addEventListener('click',event=>{
      event.preventDefault();
      const error=document.getElementById('loginError');
      error.textContent='Khôi phục mật khẩu chưa khả dụng trong bản prototype.';
      error.classList.remove('hide');
    });
  }

  /* ---------------- chat ---------------- */
  const CHAT = {
    student:{
      peer:{name:'TS. Nguyễn Minh Anh', role:'Giảng viên · Đang hoạt động', av:'lav', short:'MA'},
      convos:[
        {id:'t', name:'TS. Nguyễn Minh Anh', role:'Giảng viên', preview:'Em kéo thanh x₀ trên đồ thị nhé…', time:'09:18', unread:1, av:'lav', short:'MA', online:true, active:true},
        {id:'g', name:'Nhóm CSE122.01', role:'8 thành viên', preview:'Hà: Mai nộp bài nhóm mình nhé', time:'Hôm qua', unread:3, av:'blue', short:'N', group:true},
        {id:'b', name:'Trợ lý CalculusLab', role:'Trợ lý học tập', preview:'Bạn muốn ôn công thức nào?', time:'T2', av:'butter', short:'∫', bot:true}
      ],
      messages:[
        {type:'day', text:'Hôm nay'},
        {from:'peer', text:'Chào Long, thầy đã chấm bài “Đạo hàm cơ bản” của em. Trình bày tốt, chỉ cần bổ sung kết luận về ý nghĩa hình học.', time:'09:12'},
        {from:'me', text:'Dạ em cảm ơn thầy. Thầy cho em hỏi thêm về tiếp tuyến ở bài Giới hạn hàm số ạ.', time:'09:14', read:true},
        {from:'peer', text:'Em mở bài giảng và kéo thanh x₀ trên đồ thị. Hệ số góc của tiếp tuyến chính là f′(x₀).', time:'09:16', attach:{title:'Giới hạn hàm số', meta:'Bài giảng · 18 phút'}, formula:'f′(x₀) = lim(Δx→0) [f(x₀+Δx) − f(x₀)] / Δx'},
        {from:'me', text:'Em thấy rồi ạ! Vậy khi f′(x₀) = 0 thì tiếp tuyến nằm ngang đúng không thầy?', time:'09:18', read:true},
        {from:'peer', typing:true}
      ],
      quick:['Em đã hiểu ạ','Thầy xem lại bài giúp em','Em nộp bài muộn được không ạ?'],
      info:{progress:68, avg:7.6, weak:['Tích phân từng phần','Chuỗi số']}
    },
    teacher:{
      peer:{name:'Trần Bảo Long', role:'Sinh viên · Đang hoạt động', av:'pink', short:'BL'},
      convos:[
        {id:'s1', name:'Trần Bảo Long', role:'CSE122.01 · 68%', preview:'Em thấy rồi ạ! Vậy khi f′(x₀)…', time:'09:18', unread:1, av:'pink', short:'BL', online:true, active:true},
        {id:'s2', name:'Võ Gia Hân', role:'CSE122.01 · Cần hỗ trợ', preview:'Em chưa chắc phần quy tắc hàm hợp…', time:'08:40', unread:2, av:'butter', short:'GH', warn:true},
        {id:'s3', name:'Lê Thu Hà', role:'CSE122.01 · 54%', preview:'Dạ em đã nộp lại bài ạ', time:'Hôm qua', av:'blue', short:'TH'},
        {id:'s4', name:'Ngô Thị Mai', role:'CSE122.02 · Cần hỗ trợ', preview:'Thầy ơi bài tích phân khó quá', time:'Hôm qua', av:'lav', short:'TM', warn:true}
      ],
      messages:[
        {type:'day', text:'Hôm nay'},
        {from:'me', text:'Chào Long, thầy đã chấm bài “Đạo hàm cơ bản” của em. Trình bày tốt, chỉ cần bổ sung kết luận về ý nghĩa hình học.', time:'09:12', read:true},
        {from:'peer', text:'Dạ em cảm ơn thầy. Thầy cho em hỏi thêm về tiếp tuyến ở bài Giới hạn hàm số ạ.', time:'09:14'},
        {from:'me', text:'Em mở bài giảng và kéo thanh x₀ trên đồ thị. Hệ số góc của tiếp tuyến chính là f′(x₀).', time:'09:16', read:true, attach:{title:'Giới hạn hàm số', meta:'Bài giảng · 18 phút'}, formula:'f′(x₀) = lim(Δx→0) [f(x₀+Δx) − f(x₀)] / Δx'},
        {from:'peer', text:'Em thấy rồi ạ! Vậy khi f′(x₀) = 0 thì tiếp tuyến nằm ngang đúng không thầy?', time:'09:18'},
        {from:'peer', typing:true}
      ],
      quick:['Đúng rồi em','Xem lại bước 2 nhé','Hẹn em trao đổi 15:00','Thầy đã nhận bài'],
      info:{progress:68, avg:7.6, weak:['Tích phân từng phần','Chuỗi số']}
    }
  };
  let CHAT_PEER = {short:'MA', av:'lav'};
  function chatMsg(m){
    if (m.type==='day') return '<div class="daydiv">'+m.text+'</div>';
    if (m.typing) return '<div class="msg"><span class="avatar avatar--'+CHAT_PEER.av+'">'+CHAT_PEER.short+'</span><div class="typing"><i></i><i></i><i></i></div></div>';
    const me = m.from==='me';
    let inner = '<div class="bubble">'+escapeHTML(m.text);
    if (m.formula) inner += '<div class="formula formula--pink">'+m.formula+'</div>';
    if (m.attach) inner += '<div class="msg-attach"><span class="ico">'+icon('book')+'</span><div><strong>'+m.attach.title+'</strong><span>'+m.attach.meta+'</span></div></div>';
    inner += '</div><div class="t">'+m.time+(me?' <span>· Đã xem ✓✓</span>':'')+'</div>';
    const av = me ? 'BL' : CHAT_PEER.short;
    return '<div class="msg '+(me?'msg--me':'')+'"><span class="avatar '+(me?'avatar--pink':'avatar--'+CHAT_PEER.av)+'">'+av+'</span>'+inner+'</div>';
  }
  function renderChat(role){
    const d = CHAT[role];
    CHAT_PEER = d.peer;
    const list = document.getElementById('convoList');
    if (!list) return;
    list.innerHTML = d.convos.map(c=>'<div class="convo '+(c.active?'active':'')+'" data-convo="'+c.id+'">'+
      '<span class="avatar avatar--'+c.av+'">'+c.short+'</span><div class="meta"><strong>'+c.name+'</strong><span>'+c.preview+'</span></div>'+
      '<div class="right"><div class="time">'+c.time+'</div>'+(c.unread?'<div class="unread">'+c.unread+'</div>':'')+'</div></div>').join('');
    const th = document.getElementById('thread');
    th.innerHTML = d.messages.map(chatMsg).join('');
    th.scrollTop = th.scrollHeight;
    document.getElementById('chatPeerName').textContent = d.peer.name;
    document.getElementById('chatPeerRole').textContent = d.peer.role;
    document.getElementById('peerAvatar').className = 'avatar avatar--'+d.peer.av;
    document.getElementById('peerAvatar').textContent = d.peer.short;
    document.getElementById('quickReplies').innerHTML = d.quick.map(q=>'<button type="button">'+q+'</button>').join('');
    document.getElementById('infoProgress').textContent = d.info.progress+'%';
    document.getElementById('infoAvg').textContent = d.info.avg.toFixed(1)+'/10';
    document.getElementById('infoWeak').innerHTML = d.info.weak.map(w=>'<span class="chip chip--warn">'+w+'</span>').join('');
  }
  function initChat(){
    if (!document.getElementById('convoList')) return;
    let role = document.body.dataset.chatrole || 'student';
    function bind(){
      document.querySelectorAll('[data-chatrole-btn]').forEach(b=>{
        b.classList.toggle('active', b.getAttribute('data-chatrole-btn')===role);
        b.onclick = ()=>{ role=b.getAttribute('data-chatrole-btn'); renderChat(role); bind(); };
      });
      const back = document.querySelector('[data-chatback]');
      if (back) back.setAttribute('href', BASE+'screens/'+(role==='teacher'?'teacher-dashboard':'student-dashboard')+'.html');
      const peerHref = document.querySelector('[data-chatpeerlink]');
      if (peerHref) peerHref.setAttribute('href', BASE+'screens/student-dashboard.html');
      const send = ()=>{
        const inp=document.getElementById('chatInput');
        const text=inp.value.trim(); if(!text) return;
        CHAT[role].messages.push({from:'me',text,time:'Bây giờ',read:true});
        inp.value=''; renderChat(role); bind();
      };
      document.getElementById('sendBtn').onclick=send;
      document.getElementById('chatInput').onkeydown=e=>{ if(e.key==='Enter'){e.preventDefault();send();} };
      document.querySelectorAll('#quickReplies button').forEach(b=>{ b.onclick=()=>{document.getElementById('chatInput').value=b.textContent;document.getElementById('chatInput').focus();}; });
    }
    renderChat(role); bind();
  }

  /* ---------------- docs device frames ---------------- */
  function initFrames(){
    const frames=document.querySelectorAll('.device-screen[data-src]');
    if(!frames.length) return;
    function fit(){
      frames.forEach(fr=>{
        const iframe=fr.querySelector('iframe'); if(!iframe) return;
        const w=parseInt(fr.dataset.w||'1440',10), h=parseInt(fr.dataset.h||'900',10);
        const mobile = w<=480;
        iframe.width=w; iframe.height=h;
        const avail=fr.clientWidth || (mobile?240:520);
        const s=avail/w;
        iframe.style.transform='scale('+s+')';
        fr.style.height=Math.round(h*s)+'px';
      });
    }
    frames.forEach(fr=>{
      const iframe=fr.querySelector('iframe');
      if(iframe && !iframe.getAttribute('src')) iframe.setAttribute('src',fr.dataset.src);
    });
    fit(); window.addEventListener('resize',fit);
    setTimeout(fit,350); setTimeout(fit,1200);
  }

  /* ---------------- states demo ---------------- */
  function initToast(){
    document.querySelectorAll('[data-toast]').forEach(b=>{
      b.addEventListener('click',()=>{
        let box=document.getElementById('toasts');
        if(!box){box=document.createElement('div');box.id='toasts';box.style.cssText='position:fixed;right:22px;bottom:22px;z-index:99;display:grid;gap:10px';document.body.appendChild(box);}
        const t=document.createElement('div');t.className='toast';t.innerHTML='<span class="ic">'+icon('check')+'</span>'+(b.dataset.toast||'Đã lưu thay đổi');
        box.appendChild(t);setTimeout(()=>t.remove(),3200);
      });
    });
  }

  document.addEventListener('DOMContentLoaded',()=>{
    initGraph(); initFlash(); initPractice(); initAuth(); initChat(); initFrames(); initToast();
  });
})();
