(() => {
  'use strict';

  const text = {
    ar: {
      title: 'المعرض | Electrical Systems', brand: 'مهندس أحمد غرابيل · الأنظمة الكهربائية الذكية', services: 'الخدمات', gallery: 'المعرض', contact: 'التواصل', store: 'المتجر (قريبًا)', storeCta: 'متجر Electrical Systems — الافتتاح قريبًا', storeNote: 'صفحة متجر Beealy قيد التجهيز؛ يظل هذا الكتالوج متاحًا للتصفح والاستفسار.',
      eyebrow: 'فريق Electrical Systems · بإشراف مهندس أحمد غرابيل · مصر', lead: 'حلول الأنظمة الكهربائية الذكية للسوق المصري: KNX وDALI وBMS/DDC والتحكم بالتطبيق، مع طلب المواصفات وعروض الأسعار من فريق الموقع.',
      catalogEyebrow: 'كتالوج Electrical Systems', catalogTitle: 'منتجات الأنظمة الذكية', categoryLabel: 'التصنيف', connectionLabel: 'نوع الاتصال', search: 'ابحث عن منتج أو نظام...', allCategories: 'كل الأنظمة', allTypes: 'كل طرق الاتصال',
      category: { 'app-remote': 'تحكم بالتطبيق', knx: 'أنظمة KNX', dali: 'تحكم DALI', 'curtain-shutter': 'ستائر وشتر', 'bms-ddc': 'لوحات BMS / DDC', 'cctv-security': 'مراقبة وأمن', 'networking-wifi': 'شبكات وWi-Fi', 'motion-sensors': 'حساسات حركة' },
      type: { wifi: 'Wi-Fi مستقل', knx: 'KNX سلكي', dali: 'DALI سلكي', wired: 'سلكي / DDC', poe: 'PoE / شبكة', pir: 'حساس PIR' },
      price: 'سعر تقريبي', details: 'التفاصيل والمواصفات', empty: 'لا توجد منتجات مطابقة للفلاتر.', count: n => `${n} منتجات`,
      project: 'إضافة لقائمة المشروع', added: 'إزالة من قائمة المشروع', projectCount: n => `قائمة المشروع (${n})`, projectSaved: 'تم تحديث قائمة المشروع على هذا الجهاز.', storageError: 'تعذر حفظ القائمة محليًا. تحقق من إعدادات التخزين في المتصفح.',
      back: 'العودة للمعرض', notFound: 'المنتج غير موجود في الكتالوج المحلي.', product: 'المنتج', system: 'نوع النظام', compatibility: 'التحكم والتوافق مع التطبيق', features: 'أهم المميزات', specs: 'المواصفات الفنية', useCases: 'حالات الاستخدام', faq: 'أسئلة شائعة',
      quote: 'طلب عرض سعر / استفسار', quotePrompt: 'اكتب استفسارك أو تفاصيل المشروع', sendQuote: 'متابعة طلب الاستفسار', quoteNote: 'سيتم فتح واتساب بعد ضغطك على متابعة، ولن يتم إرسال شيء تلقائيًا.', quoteText: p => `استفسار عن ${p} من موقع Electrical Systems`,
      faqs: [
        ['هل السعر نهائي؟', 'السعر تقريبي للاسترشاد فقط، ويتحدد العرض النهائي حسب الكمية والموديل والموقع ومتطلبات التركيب.'],
        ['هل يشمل المنتج التركيب والبرمجة؟', 'لا؛ تفاصيل التوريد والتركيب والبرمجة يتم تأكيدها في عرض السعر للمشروع.'],
        ['كيف أطلب توافقًا مع نظام قائم؟', 'أرسل نوع النظام والموديل أو صورة لوحة البيانات مع الاستفسار قبل الشراء.']
      ], uses: ['المنازل والشقق', 'الفيلات والمباني متعددة الطوابق', 'المكاتب والمساحات التجارية', 'المداخل والسلالم والممرات'], terms: 'الشروط والأحكام'
    },
    en: {
      title: 'Gallery | Electrical Systems', brand: 'Eng. Ahmed Gharabil · Smart Electrical Systems', services: 'Services', gallery: 'Gallery', contact: 'Contact', store: 'Store (coming soon)', storeCta: 'Electrical Systems store — opening soon', storeNote: 'The Beealy storefront is being prepared; this catalog remains available for browsing and inquiries.',
      eyebrow: 'Electrical Systems team · Eng. Ahmed Gharabil · Egypt', lead: 'Smart electrical solutions for Egypt: KNX, DALI, BMS/DDC and app control, with product inquiries and quotations handled through the site team.',
      catalogEyebrow: 'Electrical Systems catalog', catalogTitle: 'Smart systems products', categoryLabel: 'Category', connectionLabel: 'Connection type', search: 'Search products or systems...', allCategories: 'All systems', allTypes: 'All connection types',
      category: { 'app-remote': 'App Remote Control', knx: 'KNX Systems', dali: 'DALI Lighting', 'curtain-shutter': 'Curtain & Shutter', 'bms-ddc': 'BMS / DDC Panels', 'cctv-security': 'CCTV & Security', 'networking-wifi': 'Networking & Wi-Fi', 'motion-sensors': 'Motion Sensors' },
      type: { wifi: 'Standalone Wi-Fi', knx: 'Wired KNX', dali: 'Wired DALI', wired: 'Wired / DDC', poe: 'PoE / Network', pir: 'PIR Sensor' },
      price: 'Estimated price', details: 'Details & specifications', empty: 'No products match these filters.', count: n => `${n} products`,
      project: 'Add to Project List', added: 'Remove from Project List', projectCount: n => `Project List (${n})`, projectSaved: 'Project list updated on this device.', storageError: 'Could not save locally. Check your browser storage settings.',
      back: 'Back to gallery', notFound: 'Product not found in the local catalog.', product: 'Product', system: 'System type', compatibility: 'App control & compatibility', features: 'Key features', specs: 'Technical specifications', useCases: 'Use cases', faq: 'Frequently asked questions',
      quote: 'Request a quote / inquire', quotePrompt: 'Your question or project details', sendQuote: 'Continue with inquiry', quoteNote: 'WhatsApp opens only after you press Continue; nothing is sent automatically.', quoteText: p => `Inquiry about ${p} from Electrical Systems website`,
      faqs: [
        ['Is the price final?', 'The shown price is an estimate; the confirmed quote depends on quantity, model, location, and installation requirements.'],
        ['Does the price include installation and programming?', 'Supply, installation, and programming details are confirmed in the project quotation.'],
        ['How do I check compatibility with an existing system?', 'Include the system type, model, or a photo of its label with your inquiry before purchase.']
      ], uses: ['Homes and apartments', 'Villas and multi-storey buildings', 'Offices and commercial spaces', 'Entrances, staircases, and corridors'], terms: 'Terms & Conditions'
    }
  };

  const categories = ['app-remote', 'knx', 'dali', 'curtain-shutter', 'bms-ddc', 'cctv-security', 'networking-wifi', 'motion-sensors'];
  const connectionTypes = ['wifi', 'knx', 'dali', 'wired', 'poe', 'pir'];
  const $ = id => document.getElementById(id);
  const ui = { grid: $('productGrid'), status: $('catalogStatus'), search: $('productSearch'), categories: $('categoryFilters'), types: $('connectionFilters'), detail: $('productDetail'), menu: $('galleryMobileDrawer'), menuToggle: $('galleryMenuToggle'), projectButton: $('projectListButton') };
  let lang = localStorage.getItem('gallery-language') === 'en' ? 'en' : (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar');
  let allProducts = [];
  let category = 'all';
  let type = 'all';
  let projectIds = readProjectList();
  const t = () => text[lang];
  const localize = value => typeof value === 'string' ? value : value?.[lang] || '';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  function readProjectList() {
    try {
      const value = JSON.parse(localStorage.getItem('electrical-project-products') || '[]');
      return Array.isArray(value) ? value.filter(id => typeof id === 'string') : [];
    } catch (error) {
      console.error('Unable to read the local project list:', error);
      return [];
    }
  }

  function applyLanguage() {
    const d = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = d.title;
    document.querySelectorAll('[data-gallery-i18n]').forEach(el => { const key = el.dataset.galleryI18n; if (d[key]) el.textContent = d[key]; });
    document.querySelectorAll('[data-gallery-placeholder]').forEach(el => { const key = el.dataset.galleryPlaceholder; if (d[key]) el.placeholder = d[key]; });
    document.querySelectorAll('[data-gallery-lang]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.galleryLang === lang)));
    document.querySelectorAll('[data-product-store-label]').forEach(link => { link.textContent = link.classList.contains('gallery-store-button') ? d.storeCta : d.store; });
    document.querySelectorAll('[data-product-store-note]').forEach(note => { note.textContent = d.storeNote; });
    $('catalogHeading').textContent = d.catalogTitle;
    $('catalogEyebrow').textContent = d.catalogEyebrow;
    $('categoryFilterLabel').textContent = d.categoryLabel;
    $('connectionFilterLabel').textContent = d.connectionLabel;
    ui.projectButton.textContent = d.projectCount(projectIds.length);
    renderFilters();
    renderProducts();
    renderRoute();
  }

  function renderFilters() {
    const d = t();
    const chips = (ids, selected, labels, attr, allLabel) => [{ id: 'all', label: allLabel }, ...ids.map(id => ({ id, label: labels[id] }))]
      .map(item => `<button type="button" class="filter-chip${selected === item.id ? ' is-active' : ''}" data-${attr}="${esc(item.id)}" aria-pressed="${selected === item.id}">${esc(item.label)}</button>`).join('');
    ui.categories.innerHTML = chips(categories, category, d.category, 'category', d.allCategories);
    ui.types.innerHTML = chips(connectionTypes, type, d.type, 'connection', d.allTypes);
  }

  function safeImage(path) {
    if (typeof path !== 'string' || !/^assets\/products\/[a-z0-9-]+\.(svg|jpg|jpeg|png|webp)$/i.test(path)) throw new Error(`Invalid local product image: ${path}`);
    return path;
  }

  function priceText(price) {
    const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(price);
    return `${t().price}: ${formatted}`;
  }

  function productCard(product) {
    const href = new URL(location.href);
    href.searchParams.set('page', 'product'); href.searchParams.set('id', product.id); href.searchParams.set('lang', lang);
    const badge = localize(product.badge);
    return `<article class="product-card motion-item" data-motion-dir="${allProducts.indexOf(product) % 2 === 0 ? -1 : 1}" data-motion-stagger="${allProducts.indexOf(product) % 4}"><a class="product-card__detail" href="${esc(href.pathname + href.search)}" data-product-id="${esc(product.id)}" aria-label="${esc(t().details)}: ${esc(localize(product.name))}">
      <div class="product-card__image-wrap"><img class="product-card__image" src="${esc(safeImage(product.image))}" alt="${esc(localize(product.name))}" loading="lazy"><span class="product-card__badge">${esc(badge)}</span></div>
      <div class="product-card__body"><span class="product-card__category">${esc(t().category[product.category])} · ${esc(t().type[product.connection])}</span><h3>${esc(localize(product.name))}</h3><p class="product-card__price">${esc(priceText(product.price))}</p><span class="product-card__link">${esc(t().details)} <span aria-hidden="true">←</span></span></div></a></article>`;
  }

  function renderProducts() {
    const q = ui.search.value.trim().toLocaleLowerCase();
    const found = allProducts.filter(p => {
      const textToSearch = [localize(p.name), localize(p.description), t().category[p.category], localize(p.system_type), localize(p.badge)].join(' ').toLocaleLowerCase();
      return (category === 'all' || p.category === category) && (type === 'all' || p.connection === type) && textToSearch.includes(q);
    });
    ui.grid.innerHTML = found.length ? found.map(productCard).join('') : `<p class="catalog-empty">${esc(t().empty)}</p>`;
    ui.status.textContent = t().count(found.length);
    if (typeof window.refreshCinematicMotion === 'function') window.refreshCinematicMotion();
  }

  function detailMarkup(p) {
    const d = t();
    const specs = Object.entries(p.specifications).map(([key, value]) => `<tr><th scope="row">${esc(localize(value.label))}</th><td>${esc(localize(value.value))}</td></tr>`).join('');
    const uses = p.use_cases[lang].map(use => `<li>${esc(use)}</li>`).join('');
    const features = p.features[lang].map(feature => `<li>${esc(feature)}</li>`).join('');
    const faqs = d.faqs.map(([question, answer]) => `<details class="product-faq"><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('');
    const alreadyAdded = projectIds.includes(p.id);
    const name = localize(p.name);
    return `<div class="product-detail-backdrop" data-close-detail></div><article class="product-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="productDetailTitle" tabindex="-1">
      <button type="button" class="product-detail-close" data-close-detail aria-label="${esc(d.back)}">×</button><button type="button" class="product-back" data-close-detail>← ${esc(d.back)}</button>
      <div class="product-detail-layout"><div class="product-detail-visual"><img src="${esc(safeImage(p.image))}" alt="${esc(name)}"><span class="product-card__badge">${esc(localize(p.badge))}</span></div>
      <div class="product-detail-content"><p class="gallery-eyebrow">${esc(d.category[p.category])}</p><h2 id="productDetailTitle">${esc(name)}</h2><p class="product-detail-price">${esc(priceText(p.price))}</p><p class="product-description">${esc(localize(p.description))}</p>
      <p class="product-system"><strong>${esc(d.system)}:</strong> ${esc(localize(p.system_type))}</p><section><h3>${esc(d.compatibility)}</h3><p>${esc(localize(p.app_compatibility))}</p></section>
      <div class="product-detail-actions"><button type="button" class="btn-primary" data-show-quote>${esc(d.quote)}</button><button type="button" class="btn-secondary" data-toggle-project="${esc(p.id)}">${esc(alreadyAdded ? d.added : d.project)}</button></div>
      <form class="product-quote-form" hidden><label for="productInquiry">${esc(d.quotePrompt)}</label><textarea id="productInquiry" rows="3" required></textarea><p>${esc(d.quoteNote)}</p><button type="submit" class="btn-primary">${esc(d.sendQuote)}</button></form></div></div>
      <div class="product-detail-sections"><section><h3>${esc(d.features)}</h3><ul>${features}</ul></section><section><h3>${esc(d.useCases)}</h3><ul>${uses}</ul></section><section><h3>${esc(d.specs)}</h3><div class="spec-table-wrap"><table class="spec-table"><tbody>${specs}</tbody></table></div></section><section><h3>${esc(d.faq)}</h3>${faqs}</section></div></article>`;
  }

  function renderRoute() {
    const params = new URLSearchParams(location.search);
    const productId = params.get('page') === 'product' ? params.get('id') : null;
    const product = productId && allProducts.find(item => item.id === productId);
    if (!productId) { ui.detail.hidden = true; ui.detail.innerHTML = ''; document.body.classList.remove('product-detail-open'); return; }
    ui.detail.hidden = false;
    ui.detail.innerHTML = product ? detailMarkup(product) : `<div class="product-detail-backdrop" data-close-detail></div><article class="product-detail-dialog product-not-found" role="dialog" aria-modal="true"><button type="button" class="product-back" data-close-detail>← ${esc(t().back)}</button><p>${esc(t().notFound)}</p></article>`;
    document.body.classList.add('product-detail-open');
    ui.detail.querySelector('.product-detail-dialog')?.focus();
    document.body.classList.add('product-detail-open');
  }

  function routeToGallery() {
    const url = new URL(location.href);
    url.searchParams.set('page', 'gallery');
    url.searchParams.set('lang', lang);
    url.searchParams.delete('id');
    history.pushState({ gallery: true }, '', url);
    renderRoute();
    document.body.classList.remove('product-detail-open');
  }

  function toggleProject(id, button) {
    projectIds = projectIds.includes(id) ? projectIds.filter(item => item !== id) : [...projectIds, id];
    try {
      localStorage.setItem('electrical-project-products', JSON.stringify(projectIds));
      if (button) button.textContent = projectIds.includes(id) ? t().added : t().project;
      ui.projectButton.textContent = t().projectCount(projectIds.length);
      ui.status.textContent = t().projectSaved;
    } catch (error) {
      console.error('Unable to save the local project list:', error);
      ui.status.textContent = t().storageError;
    }
  }

  function openProduct(id) {
    const url = new URL(location.href);
    url.searchParams.set('page', 'product'); url.searchParams.set('id', id); url.searchParams.set('lang', lang);
    history.pushState({ gallery: true, product: id }, '', url);
    renderRoute();
    document.body.classList.add('product-detail-open');
  }

  function showProjectList() {
    const selected = allProducts.filter(product => projectIds.includes(product.id));
    const d = t();
    const rows = selected.map(p => `<li><a href="${esc(new URL(`?page=product&id=${encodeURIComponent(p.id)}&lang=${lang}`, location.href).href)}" data-product-id="${esc(p.id)}">${esc(localize(p.name))}</a><span>${esc(priceText(p.price))}</span></li>`).join('');
    const dialog = document.createElement('dialog');
    dialog.className = 'project-list-dialog';
    dialog.innerHTML = `<form method="dialog"><button class="product-detail-close" aria-label="Close">×</button></form><h2>${esc(d.projectCount(selected.length))}</h2>${selected.length ? `<ul>${rows}</ul>` : `<p>${esc(d.empty)}</p>`}`;
    dialog.addEventListener('click', event => { const link = event.target.closest('[data-product-id]'); if (link) { event.preventDefault(); const id = link.dataset.productId; dialog.close(); dialog.remove(); openProduct(id); } });
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }

  ui.categories.addEventListener('click', event => { const button = event.target.closest('[data-category]'); if (button) { category = button.dataset.category; renderFilters(); renderProducts(); } });
  ui.types.addEventListener('click', event => { const button = event.target.closest('[data-connection]'); if (button) { type = button.dataset.connection; renderFilters(); renderProducts(); } });
  ui.search.addEventListener('input', renderProducts);
  ui.grid.addEventListener('click', event => { const link = event.target.closest('[data-product-id]'); if (link) { event.preventDefault(); openProduct(link.dataset.productId); } });
  ui.detail.addEventListener('click', event => {
    if (event.target.closest('[data-close-detail]')) { routeToGallery(); return; }
    const project = event.target.closest('[data-toggle-project]');
    if (project) { toggleProject(project.dataset.toggleProject, project); return; }
    if (event.target.closest('[data-show-quote]')) { ui.detail.querySelector('.product-quote-form').hidden = false; ui.detail.querySelector('#productInquiry').focus(); }
  });
  ui.detail.addEventListener('submit', event => {
    if (!event.target.matches('.product-quote-form')) return;
    event.preventDefault();
    const product = allProducts.find(item => item.id === new URLSearchParams(location.search).get('id'));
    if (!product) return;
    const message = `${t().quoteText(localize(product.name))}\n${event.target.querySelector('textarea').value.trim()}\nElectrical Systems — Eng. Ahmed Gharabil`;
    window.open(`https://wa.me/201080074617?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
  ui.projectButton.addEventListener('click', showProjectList);
  ui.menuToggle.addEventListener('click', () => { const open = ui.menu.classList.toggle('open'); ui.menuToggle.setAttribute('aria-expanded', String(open)); ui.menu.setAttribute('aria-hidden', String(!open)); });
  ui.menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { ui.menu.classList.remove('open'); ui.menuToggle.setAttribute('aria-expanded', 'false'); ui.menu.setAttribute('aria-hidden', 'true'); }));
  document.querySelectorAll('[data-gallery-lang]').forEach(button => button.addEventListener('click', () => { lang = button.dataset.galleryLang; localStorage.setItem('gallery-language', lang); const url = new URL(location.href); url.searchParams.set('lang', lang); history.replaceState(history.state, '', url); applyLanguage(); }));
  window.addEventListener('popstate', () => { renderRoute(); document.body.classList.toggle('product-detail-open', !ui.detail.hidden); });

  async function boot() {
    applyLanguage();
    try {
      const response = await fetch('./products.json', { cache: 'no-store' });
      if (!response.ok) throw new Error(`products.json returned HTTP ${response.status}`);
      const catalog = await response.json();
      if (!Array.isArray(catalog)) throw new Error('products.json must contain a product array.');
      const ids = new Set();
      allProducts = catalog.map((product, index) => {
        if (!product || typeof product.id !== 'string' || !product.id || ids.has(product.id)) throw new Error(`Invalid or duplicate product id at index ${index}.`);
        if (!categories.includes(product.category) || !connectionTypes.includes(product.connection) || !Number.isFinite(product.price) || product.price < 0) throw new Error(`Invalid catalog fields for product ${product.id}.`);
        safeImage(product.image);
        ids.add(product.id);
        return product;
      });
      renderProducts();
      renderRoute();
    } catch (error) {
      console.error('Unable to load the local product catalog:', error);
      ui.status.textContent = lang === 'ar' ? 'تعذر تحميل كتالوج المنتجات المحلي.' : 'Could not load the local product catalog.';
      ui.grid.innerHTML = '';
    }
  }

  applyLanguage();
  boot();
})();
