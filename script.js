// script.js - Visiting Card Maker
// Ensure DOM loaded
window.addEventListener('DOMContentLoaded', () => {
  // Elements
  const fullName = document.getElementById('fullName');
  const jobTitle = document.getElementById('jobTitle');
  const companyName = document.getElementById('companyName');
  const phone = document.getElementById('phone');
  const email = document.getElementById('email');
  const website = document.getElementById('website');
  const address = document.getElementById('address');
  const logoInput = document.getElementById('logoInput');

  const namePreview = document.getElementById('namePreview');
  const titlePreview = document.getElementById('titlePreview');
  const companyPreview = document.getElementById('companyPreview');
  const phonePreview = document.getElementById('phonePreview');
  const emailPreview = document.getElementById('emailPreview');
  const websitePreview = document.getElementById('websitePreview');
  const addressPreview = document.getElementById('addressPreview');
  const logoPreview = document.getElementById('logoPreview');
  const visitingCard = document.getElementById('visitingCard');

  const accentColor = document.getElementById('accentColor');
  const radius = document.getElementById('radius');
  const radiusVal = document.getElementById('radiusVal');
  const themeSelect = document.getElementById('themeSelect');
  const fontSelect = document.getElementById('fontSelect');
  const presetBtns = document.querySelectorAll('.preset');

  // Template storage
  const saveTemplateBtn = document.getElementById('saveTemplate');
  const loadTemplateBtn = document.getElementById('loadTemplate');
  const deleteTemplateBtn = document.getElementById('deleteTemplate');
  const templatesList = document.getElementById('templatesList');
  const templateName = document.getElementById('templateName');

  // Export & actions
  const downloadPNG = document.getElementById('downloadPNG');
  const downloadPDF = document.getElementById('downloadPDF');
  const printCard = document.getElementById('printCard');
  const resetBtn = document.getElementById('resetBtn');

  // utility: throttle update animation
  let flashTimer;
  function flashCard() {
    visitingCard.classList.remove('update-flash');
    void visitingCard.offsetWidth;
    visitingCard.classList.add('update-flash');
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => {
      visitingCard.classList.remove('update-flash');
    }, 500);
  }

  // initial values
  const defaults = {
    fullName: 'Jane Doe',
    jobTitle: 'Product Designer',
    companyName: 'Acme Co.',
    phone: '+91 98765 43210',
    email: 'you@example.com',
    website: 'your.site',
    address: 'City, State',
    accent: '#146C94',
    radius: 8,
    theme: 'classic',
    font: 'inter-playfair'
  };

  // apply defaults if fields empty
  function applyDefaults() {
    fullName.value = defaults.fullName;
    jobTitle.value = defaults.jobTitle;
    companyName.value = defaults.companyName;
    phone.value = defaults.phone;
    email.value = defaults.email;
    website.value = defaults.website;
    address.value = defaults.address;
    accentColor.value = defaults.accent;
    radius.value = defaults.radius;
    radiusVal.innerText = defaults.radius + 'px';
    themeSelect.value = defaults.theme;
    fontSelect.value = defaults.font;
    updatePreview();
  }
  applyDefaults();

  // Update Preview logic
  function updatePreview() {
    // set text or fallback
    namePreview.textContent = fullName.value || 'Full Name';
    titlePreview.textContent = jobTitle.value || 'Position';
    companyPreview.textContent = companyName.value || 'Company';
    phonePreview.textContent = phone.value || '';
    emailPreview.textContent = email.value || '';
    websitePreview.textContent = website.value ? (website.value.replace(/^https?:\/\//, '')) : '';
    addressPreview.textContent = address.value || '';

    // style updates
    visitingCard.style.setProperty('--accent', accentColor.value);
    document.documentElement.style.setProperty('--accent', accentColor.value);
    visitingCard.style.borderRadius = radius.value + 'px';
    radiusVal.innerText = radius.value + 'px';

    // theme application (simple color presets)
    applyTheme(themeSelect.value);

    // fonts
    applyFont(fontSelect.value);

    // animate
    flashCard();

    // auto-fit text
    autoFitText(namePreview, 18, 11);
    autoFitText(companyPreview, 12, 9);
    autoFitText(titlePreview, 11, 8);
  }

  // Event listeners for inputs
  [fullName, jobTitle, companyName, phone, email, website, address, accentColor, radius, themeSelect, fontSelect].forEach(el => {
    el.addEventListener('input', updatePreview);
  });

  // Logo handling
  logoInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      logoPreview.innerHTML = '<span class="logo-placeholder">Logo</span>';
      return;
    }
    const reader = new FileReader();
    reader.onload = function (ev) {
      logoPreview.innerHTML = '';
      const img = document.createElement('img');
      img.src = ev.target.result;
      logoPreview.appendChild(img);
    };
    reader.readAsDataURL(file);
    flashCard();
  });

  // theme presets
  function applyTheme(name) {
    // minimal theme changes via CSS variables and classes
    visitingCard.dataset.theme = name;
    switch (name) {
      case 'classic':
        document.documentElement.style.setProperty('--accent', accentColor.value || '#146C94');
        visitingCard.style.background = 'linear-gradient(180deg,#fff,#fbfdff)';
        break;
      case 'dark':
        visitingCard.style.background = 'linear-gradient(180deg,#0f172a,#071029)';
        visitingCard.style.color = '#fff';
        break;
      case 'muted':
        visitingCard.style.background = 'linear-gradient(180deg,#fffaf6,#fff7f0)';
        document.documentElement.style.setProperty('--accent', '#9A6B3C');
        break;
      case 'pink':
        visitingCard.style.background = 'linear-gradient(180deg,#fff5f7,#fff0f5)';
        document.documentElement.style.setProperty('--accent', '#C94C7C');
        break;
      case 'mono':
        visitingCard.style.background = 'linear-gradient(180deg,#ffffff,#f9fafb)';
        document.documentElement.style.setProperty('--accent', '#111827');
        break;
      default:
        visitingCard.style.background = '';
    }
  }

  // Apply font pair selection
  function applyFont(val) {
    switch (val) {
      case 'inter-playfair':
        visitingCard.style.setProperty('--font-sans', "Inter, system-ui, -apple-system, 'Segoe UI', Roboto");
        visitingCard.style.setProperty('--font-display', "'Playfair Display', serif");
        namePreview.style.fontFamily = "var(--font-display)";
        break;
      case 'inter-only':
        visitingCard.style.setProperty('--font-sans', "Inter, system-ui, -apple-system, 'Segoe UI', Roboto");
        namePreview.style.fontFamily = "var(--font-sans)";
        break;
      case 'playfair-only':
        visitingCard.style.setProperty('--font-display', "'Playfair Display', serif");
        namePreview.style.fontFamily = "var(--font-display)";
        break;
    }
  }

  // preset buttons
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.preset;
      if (p === 'preset1') {
        accentColor.value = '#146C94';
        themeSelect.value = 'classic';
        radius.value = 8;
      } else if (p === 'preset2') {
        accentColor.value = '#7C3AED';
        themeSelect.value = 'muted';
        radius.value = 12;
      } else {
        accentColor.value = '#D97706';
        themeSelect.value = 'pink';
        radius.value = 10;
      }
      updatePreview();
    });
  });

  // Auto-fit text inside container by reducing font size
  function autoFitText(el, startPx = 18, minPx = 8) {
    // reduce font size until text fits horizontally
    el.style.fontSize = startPx + 'px';
    const parentWidth = el.parentElement.clientWidth - 12;
    let fs = startPx;
    while (el.scrollWidth > parentWidth && fs > minPx) {
      fs -= 0.5;
      el.style.fontSize = fs + 'px';
    }
  }

  // Export functions
  function toBlobAndDownload(element, filename, type='png') {
    html2canvas(element, { scale: 3, useCORS: true, backgroundColor: null }).then(canvas => {
      if (type === 'png' || type === 'jpeg') {
        const mime = type === 'png' ? 'image/png' : 'image/jpeg';
        canvas.toBlob(blob => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
        }, mime, 0.95);
      }
    }).catch(err => {
      alert('Export failed: ' + err.message);
    });
  }

  downloadPNG.addEventListener('click', () => {
    toBlobAndDownload(visitingCard, 'visiting-card.png', 'png');
  });

  downloadPDF.addEventListener('click', async () => {
    try {
      const canvas = await html2canvas(visitingCard, { scale: 3, useCORS: true, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png', 1.0);
      // jspdf usage
      const { jsPDF } = window.jspdf;
      // Create PDF sized to card aspect ratio at 300 DPI -> but we'll use standard A4 placement
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'in',
        format: [3.5, 2] // direct card size in inches
      });
      // add image to PDF full size
      pdf.addImage(imgData, 'PNG', 0, 0, 3.5, 2);
      pdf.save('visiting-card.pdf');
    } catch (err) {
      alert('PDF generation failed: ' + err.message);
    }
  });

  printCard.addEventListener('click', () => {
    window.print();
  });

  // Reset
  resetBtn.addEventListener('click', () => {
    if (!confirm('Reset the form and preview to defaults?')) return;
    logoPreview.innerHTML = '<span class="logo-placeholder">Logo</span>';
    logoInput.value = '';
    applyDefaults();
  });

  // Local storage templates
  const STORAGE_KEY = 'visiting_card_templates_v1';

  function loadTemplatesToList() {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : {};
    // clear options
    templatesList.innerHTML = '<option value="">-- none --</option>';
    Object.keys(list).forEach(name => {
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      templatesList.appendChild(opt);
    });
  }
  loadTemplatesToList();

  saveTemplateBtn.addEventListener('click', () => {
    const name = (templateName.value || '').trim();
    if (!name) return alert('Enter a template name to save.');
    const raw = localStorage.getItem(STORAGE_KEY);
    const templates = raw ? JSON.parse(raw) : {};
    // Save current form state (logo as dataURL if available)
    const logoImg = logoPreview.querySelector('img');
    const logoData = logoImg ? logoImg.src : null;
    templates[name] = {
      fullName: fullName.value,
      jobTitle: jobTitle.value,
      companyName: companyName.value,
      phone: phone.value,
      email: email.value,
      website: website.value,
      address: address.value,
      accent: accentColor.value,
      radius: radius.value,
      theme: themeSelect.value,
      font: fontSelect.value,
      logo: logoData
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
    loadTemplatesToList();
    alert('Template saved: ' + name);
  });

  loadTemplateBtn.addEventListener('click', () => {
    const sel = templatesList.value;
    if (!sel) return alert('Select a template from the list to load.');
    const raw = localStorage.getItem(STORAGE_KEY);
    const templates = raw ? JSON.parse(raw) : {};
    const data = templates[sel];
    if (!data) return alert('Template not found.');
    fullName.value = data.fullName || '';
    jobTitle.value = data.jobTitle || '';
    companyName.value = data.companyName || '';
    phone.value = data.phone || '';
    email.value = data.email || '';
    website.value = data.website || '';
    address.value = data.address || '';
    accentColor.value = data.accent || '#146C94';
    radius.value = data.radius || 8;
    themeSelect.value = data.theme || 'classic';
    fontSelect.value = data.font || 'inter-playfair';
    if (data.logo) {
      logoPreview.innerHTML = '';
      const img = document.createElement('img');
      img.src = data.logo;
      logoPreview.appendChild(img);
    } else {
      logoPreview.innerHTML = '<span class="logo-placeholder">Logo</span>';
    }
    updatePreview();
  });

  deleteTemplateBtn.addEventListener('click', () => {
    const sel = templatesList.value;
    if (!sel) return alert('Select a template to delete.');
    if (!confirm('Delete template "' + sel + '"? This cannot be undone.')) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    const templates = raw ? JSON.parse(raw) : {};
    delete templates[sel];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
    loadTemplatesToList();
    alert('Deleted: ' + sel);
  });

  // load on select change to preview
  templatesList.addEventListener('change', () => {
    if (!templatesList.value) return;
    templateName.value = templatesList.value;
  });

  // Initialize preview once
  updatePreview();
});
