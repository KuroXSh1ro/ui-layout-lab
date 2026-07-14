/** Danh mục layout demo — mỗi mục có preview HTML để render trong khung thiết bị */

export const categories = [
  { id: 'foundation', label: 'Nền tảng' },
  { id: 'advanced', label: 'Nâng cao' },
  { id: 'nav', label: 'Điều hướng' },
  { id: 'mobile', label: 'Mobile' },
]

export const layouts = [
  {
    id: 'grid',
    category: 'foundation',
    title: 'CSS Grid',
    device: 'desktop',
    blurb: 'Lưới hàng × cột. Dùng khi bố cục 2 chiều, khoảng cách đều, responsive theo track.',
    tip: 'Thử đổi số cột bằng thanh điều khiển bên dưới preview.',
    html: `
      <div class="demo demo-grid" data-cols="3">
        <header class="dg-header">Header</header>
        <div class="dg-cell">A</div>
        <div class="dg-cell">B</div>
        <div class="dg-cell">C</div>
        <div class="dg-cell wide">Featured</div>
        <div class="dg-cell">D</div>
        <footer class="dg-footer">Footer</footer>
      </div>
    `,
    controls: [
      { id: 'cols', label: 'Số cột', type: 'range', min: 2, max: 4, value: 3 },
    ],
  },
  {
    id: 'flexbox',
    category: 'foundation',
    title: 'Flexbox',
    device: 'desktop',
    blurb: 'Layout một chiều. Tốt cho căn chỉnh, phân bố khoảng trống, toolbar, hàng nút.',
    tip: 'Đổi hướng row/column và justify để thấy khoảng cách thay đổi.',
    html: `
      <div class="demo demo-flex" data-dir="row" data-justify="space-between">
        <div class="df-item">1</div>
        <div class="df-item">2</div>
        <div class="df-item">3</div>
        <div class="df-item">4</div>
      </div>
    `,
    controls: [
      {
        id: 'dir',
        label: 'Hướng',
        type: 'segment',
        options: [
          { value: 'row', label: 'Row' },
          { value: 'column', label: 'Column' },
        ],
        value: 'row',
      },
      {
        id: 'justify',
        label: 'Justify',
        type: 'segment',
        options: [
          { value: 'flex-start', label: 'Start' },
          { value: 'center', label: 'Center' },
          { value: 'space-between', label: 'Between' },
          { value: 'space-around', label: 'Around' },
        ],
        value: 'space-between',
      },
    ],
  },
  {
    id: 'cards',
    category: 'foundation',
    title: 'Card Layout',
    device: 'desktop',
    blurb: 'Các khối nội dung tự chứa — dashboard, catalog, nội dung dễ quét.',
    tip: 'Mỗi card là một đơn vị: ảnh + tiêu đề + mô tả + hành động.',
    html: `
      <div class="demo demo-cards">
        <article class="card"><div class="card-media m1"></div><h3>Analytics</h3><p>Theo dõi chỉ số theo tuần.</p><button type="button">Mở</button></article>
        <article class="card"><div class="card-media m2"></div><h3>Projects</h3><p>Danh sách dự án đang chạy.</p><button type="button">Mở</button></article>
        <article class="card"><div class="card-media m3"></div><h3>Team</h3><p>Thành viên & vai trò.</p><button type="button">Mở</button></article>
        <article class="card"><div class="card-media m4"></div><h3>Billing</h3><p>Gói dịch vụ hiện tại.</p><button type="button">Mở</button></article>
      </div>
    `,
  },
  {
    id: 'sidebar',
    category: 'foundation',
    title: 'Sidebar Layout',
    device: 'desktop',
    blurb: 'Thanh dọc cố định + vùng nội dung chính. Chuẩn cho app nhiều mục.',
    tip: 'Sidebar giữ navigation; main chứa công việc hiện tại.',
    html: `
      <div class="demo demo-sidebar">
        <aside class="sb-nav">
          <div class="sb-brand">Nova</div>
          <a class="active" href="#">Overview</a>
          <a href="#">Inbox</a>
          <a href="#">Reports</a>
          <a href="#">Settings</a>
        </aside>
        <main class="sb-main">
          <h2>Overview</h2>
          <p>Vùng làm việc chính. Sidebar luôn hiện để nhảy nhanh giữa các mục.</p>
          <div class="sb-blocks">
            <div></div><div></div><div></div>
          </div>
        </main>
      </div>
    `,
  },
  {
    id: 'holy-grail',
    category: 'foundation',
    title: 'Holy Grail',
    device: 'desktop',
    blurb: 'Header + footer + content + hai sidebar. Tối đa diện tích, navigation luôn sẵn.',
    tip: 'Thường dùng CSS Grid: header/footer full width, 3 cột giữa.',
    html: `
      <div class="demo demo-holy">
        <header>Header</header>
        <aside class="left">Nav</aside>
        <main>Nội dung chính — bài viết, bảng, form…</main>
        <aside class="right">Aside</aside>
        <footer>Footer</footer>
      </div>
    `,
  },
  {
    id: 'masonry',
    category: 'advanced',
    title: 'Masonry',
    device: 'desktop',
    blurb: 'Cột xếp item chiều cao lệch nhau, giảm khoảng trống. Gallery & portfolio.',
    tip: 'CSS columns hoặc grid + span; item không khép thành hàng đều.',
    html: `
      <div class="demo demo-masonry">
        <div class="ms h1">01</div>
        <div class="ms h3">02</div>
        <div class="ms h2">03</div>
        <div class="ms h2">04</div>
        <div class="ms h1">05</div>
        <div class="ms h3">06</div>
        <div class="ms h2">07</div>
        <div class="ms h1">08</div>
      </div>
    `,
  },
  {
    id: 'split',
    category: 'advanced',
    title: 'Split Screen',
    device: 'desktop',
    blurb: 'Hai nửa ngang nhau — so sánh, lựa chọn, landing đối lập.',
    tip: 'Mỗi phía nên có “danh tính” riêng: màu, ảnh, CTA.',
    html: `
      <div class="demo demo-split">
        <section class="sp left">
          <span>For creators</span>
          <h2>Studio</h2>
          <p>Công cụ thiết kế & publish.</p>
          <button type="button">Explore</button>
        </section>
        <section class="sp right">
          <span>For teams</span>
          <h2>Workspace</h2>
          <p>Cộng tác real-time.</p>
          <button type="button">Start</button>
        </section>
      </div>
    `,
  },
  {
    id: 'magazine',
    category: 'advanced',
    title: 'Magazine',
    device: 'desktop',
    blurb: 'Hierarchy kiểu báo: lead story lớn → feature → tin ngắn.',
    tip: 'Người đọc hiểu ngay phần nào quan trọng nhất.',
    html: `
      <div class="demo demo-mag">
        <article class="lead">
          <div class="mag-media"></div>
          <h2>Lead story chiếm không gian lớn nhất</h2>
          <p>Tóm tắt 2 dòng giúp người dùng quyết định đọc tiếp.</p>
        </article>
        <article class="feat"><h3>Feature A</h3><p>Bài phụ.</p></article>
        <article class="feat"><h3>Feature B</h3><p>Bài phụ.</p></article>
        <article class="brief">Brief 1</article>
        <article class="brief">Brief 2</article>
        <article class="brief">Brief 3</article>
      </div>
    `,
  },
  {
    id: 'scan',
    category: 'advanced',
    title: 'F & Z Pattern',
    device: 'desktop',
    blurb: 'Đường quét mắt: F cho nội dung dài; Z cho landing conversion.',
    tip: 'Bật overlay để thấy đường quét. CTA nên nằm ở điểm kết của đường Z.',
    html: `
      <div class="demo demo-scan" data-pattern="z">
        <div class="sc-bar">
          <strong class="logo">Brand</strong>
          <button type="button" class="cta">Get started</button>
        </div>
        <div class="sc-hero">
          <h2>Headline ngắn, rõ</h2>
          <p>Một câu hỗ trợ. Pattern Z dẫn mắt từ logo → CTA → visual → CTA phụ.</p>
        </div>
        <div class="sc-visual"></div>
        <button type="button" class="cta secondary">Learn more</button>
        <svg class="scan-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path class="path-z" d="M12 14 H88 L12 72 H88" fill="none" stroke-width="1.2"/>
          <path class="path-f" d="M12 16 H78 M12 40 H58 M12 40 V86" fill="none" stroke-width="1.2"/>
        </svg>
      </div>
    `,
    controls: [
      {
        id: 'pattern',
        label: 'Pattern',
        type: 'segment',
        options: [
          { value: 'z', label: 'Z-Pattern' },
          { value: 'f', label: 'F-Pattern' },
        ],
        value: 'z',
      },
    ],
  },
  {
    id: 'fixed-nav',
    category: 'nav',
    title: 'Fixed Navigation',
    device: 'desktop',
    blurb: 'Nav neo trên viewport — luôn với được khi scroll. Docs & marketing SaaS.',
    tip: 'Scroll trong khung để thấy nav không biến mất.',
    html: `
      <div class="demo demo-fixed">
        <nav class="fx-nav">
          <strong>Docs</strong>
          <div class="fx-links"><a href="#">Guide</a><a href="#">API</a><a href="#">Blog</a></div>
        </nav>
        <div class="fx-scroll">
          <section><h2>Section 1</h2><p>Nội dung dài… cuộn để thấy nav vẫn dính trên cùng.</p></section>
          <section><h2>Section 2</h2><p>Fixed nav giảm ma sát khi nhảy giữa các phần.</p></section>
          <section><h2>Section 3</h2><p>Phù hợp site nhiều section, tài liệu, landing dài.</p></section>
          <section><h2>Section 4</h2><p>Kết thúc demo scroll.</p></section>
        </div>
      </div>
    `,
  },
  {
    id: 'hamburger',
    category: 'nav',
    title: 'Hidden Navigation',
    device: 'desktop',
    blurb: 'Menu ẩn sau hamburger — tối đa diện tích nội dung / immersive.',
    tip: 'Bấm icon để mở panel. Dùng khi navigation không cần hiện suốt.',
    html: `
      <div class="demo demo-burger">
        <header class="bg-top">
          <button type="button" class="burger-btn" aria-label="Mở menu" data-action="toggle-menu">
            <span></span><span></span><span></span>
          </button>
          <strong>Portfolio</strong>
          <span class="spacer"></span>
        </header>
        <div class="bg-stage">
          <h2>Toàn màn hình là canvas</h2>
          <p>Navigation chỉ xuất hiện khi cần.</p>
        </div>
        <aside class="bg-drawer" data-open="false">
          <a href="#">Work</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </aside>
        <div class="bg-scrim" data-action="toggle-menu"></div>
      </div>
    `,
  },
  {
    id: 'bottom-nav',
    category: 'mobile',
    title: 'Bottom Navigation',
    device: 'phone',
    blurb: '3–5 đích ngang hàng ở đáy màn hình. Chuẩn Material cho mobile.',
    tip: 'Ngón cái với dễ. Trên desktop lớn thường thành navigation rail.',
    html: `
      <div class="demo demo-bottom">
        <main class="bn-main">
          <h2>Home</h2>
          <div class="bn-cards"><div></div><div></div><div></div></div>
        </main>
        <nav class="bn-bar">
          <button type="button" class="active"><i></i><span>Home</span></button>
          <button type="button"><i></i><span>Search</span></button>
          <button type="button"><i></i><span>Alerts</span></button>
          <button type="button"><i></i><span>You</span></button>
        </nav>
      </div>
    `,
  },
  {
    id: 'drawer',
    category: 'mobile',
    title: 'Navigation Drawer',
    device: 'phone',
    blurb: 'Drawer trượt khi >5 đích. Phù hợp app cấu trúc phức tạp.',
    tip: 'Bấm menu để kéo drawer. Ít lý tưởng hơn bottom nav trên màn nhỏ.',
    html: `
      <div class="demo demo-drawer">
        <header>
          <button type="button" data-action="toggle-drawer" aria-label="Menu">☰</button>
          <strong>Mail</strong>
        </header>
        <main>
          <div class="row"></div>
          <div class="row"></div>
          <div class="row"></div>
          <div class="row"></div>
        </main>
        <aside class="dw" data-open="false">
          <p class="dw-title">Folders</p>
          <a href="#">Inbox</a>
          <a href="#">Starred</a>
          <a href="#">Sent</a>
          <a href="#">Drafts</a>
          <a href="#">Archive</a>
          <a href="#">Spam</a>
          <a href="#">Trash</a>
        </aside>
        <div class="dw-scrim" data-action="toggle-drawer"></div>
      </div>
    `,
  },
  {
    id: 'fab',
    category: 'mobile',
    title: 'Floating Action Button',
    device: 'phone',
    blurb: 'Nút nổi cho hành động ưu tiên cao nhất — Compose, Add, Capture…',
    tip: 'FAB luôn nổi trên nội dung đang scroll. Chỉ dùng 1 FAB chính.',
    html: `
      <div class="demo demo-fab">
        <header>Notes</header>
        <main class="fab-list">
          <div>Ghi chú họp sprint</div>
          <div>Ý tưởng landing</div>
          <div>Checklist release</div>
          <div>Feedback customer</div>
          <div>Roadmap Q3</div>
        </main>
        <button type="button" class="fab" aria-label="Tạo mới">+</button>
      </div>
    `,
  },
]
