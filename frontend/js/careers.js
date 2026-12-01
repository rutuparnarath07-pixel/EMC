const JOBS_DATA = [
  {
    id: 1,
    title: "Project Engineer - Water Supply",
    department: "Engineering",
    location: "Bhubaneswar, Odisha",
    type: "Full-time",
    postedDate: "12 Sep 2026",
    description: "Support design, hydraulic modeling and project supervision of 24x7 urban water supply projects across Odisha.",
    responsibilities: [
      "Prepare detailed project reports (DPRs) and hydraulic network models using EPANET/WaterGEMS.",
      "Conduct site inspections and supervise contractor execution quality for water treatment plants.",
      "Coordinate with municipal authorities and client engineering teams."
    ],
    requirements: [
      "B.Tech/M.Tech in Civil / Environmental Engineering.",
      "3-6 years experience in water supply network engineering.",
      "Proficiency in EPANET, AutoCAD, and MS Project."
    ]
  },
  {
    id: 2,
    title: "GIS Analyst",
    department: "GIS & IT",
    location: "Bhubaneswar, Odisha / Remote",
    type: "Full-time",
    postedDate: "08 Sep 2026",
    description: "Work on spatial data analysis, drone mapping integration, and WebGIS utility monitoring platforms.",
    responsibilities: [
      "Perform spatial overlays, geodatabase modeling, and drone orthomosaic image processing.",
      "Develop WebGIS map layers and dashboard widgets."
    ],
    requirements: [
      "Degree in Geoinformatics, Remote Sensing, or GIS.",
      "2+ years experience with ArcGIS Pro, QGIS, and GeoServer."
    ]
  },
  {
    id: 3,
    title: "Environmental Consultant",
    department: "Environmental",
    location: "Multiple Locations",
    type: "Full-time",
    postedDate: "05 Sep 2026",
    description: "Conduct environmental impact assessments (EIA), prepare EMPs and support climate adaptation projects.",
    responsibilities: [
      "Conduct environmental baseline surveys and public consultation meetings.",
      "Prepare EIA reports for statutory clearance."
    ],
    requirements: [
      "M.Sc / M.Tech in Environmental Science / Engineering.",
      "NABET accreditation is preferred."
    ]
  },
  {
    id: 4,
    title: "Urban Planner",
    department: "Urban Planning",
    location: "Bhubaneswar, Odisha",
    type: "Full-time",
    postedDate: "01 Sep 2026",
    description: "Prepare city development master plans, feasibility studies and urban revitalization strategies.",
    responsibilities: [
      "Draft land use zoning maps and municipal utility corridors.",
      "Synthesize demographic growth projections into infrastructure plans."
    ],
    requirements: [
      "Master of Urban Planning (MUP) / B.Arch.",
      "3+ years urban planning consultancy experience."
    ]
  },
  {
    id: 5,
    title: "Software Developer (Full Stack)",
    department: "GIS & IT",
    location: "Bhubaneswar, Odisha / Remote",
    type: "Full-time",
    postedDate: "28 Aug 2026",
    description: "Develop and maintain web-based solutions for infrastructure data portals and smart city dashboards.",
    responsibilities: [
      "Build REST APIs with Python/Node.js and modern frontend web components.",
      "Integrate PostgreSQL/PostGIS spatial databases."
    ],
    requirements: [
      "B.Tech in CS/IT or equivalent experience.",
      "Strong skills in JavaScript, Python/Flask, and SQL databases."
    ]
  }
];

const HR_EMAIL = 'hr@ecometrix.co.in';

// Endpoint that receives the "Share Your CV" form (multipart/form-data)
const CV_ENDPOINT = '/api/careers/share-cv';

function escapeHTML(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const PIN_ICON = '<svg class="job-pin" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>';

document.addEventListener('DOMContentLoaded', () => {
  // Hero "Share Your CV" button opens the CV popup
  const shareCvBtn = document.getElementById('shareCvBtn');
  if (shareCvBtn) shareCvBtn.addEventListener('click', openCvModal);

  const container = document.getElementById('jobsListContainer');
  if (!container) return;

  renderJobsList(JOBS_DATA, container);
  setupJobFilters(container);

  container.addEventListener('click', (e) => {
    const card = e.target.closest('.job-card');
    if (!card) return;
    const job = JOBS_DATA.find(j => j.id === parseInt(card.dataset.id, 10));
    if (!job) return;
    if (e.target.closest('[data-action="apply"]')) {
      openApplyPopup(job);
    } else {
      openJobModal(job);
    }
  });
});

function renderJobsList(data, container) {
  if (data.length === 0) {
    container.innerHTML = '<p class="jobs-empty-msg">No open positions matching your filter.</p>';
    return;
  }

  container.innerHTML = data.map(job => `
    <div class="job-card" data-id="${job.id}">
      <div class="job-info">
        <div class="job-icon"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg></div>
        <div>
          <h3 class="job-title">${escapeHTML(job.title)}</h3>
          <div class="job-location">${PIN_ICON}${escapeHTML(job.location)} • Posted ${escapeHTML(job.postedDate)}</div>
          <div class="job-tags">
            <span class="job-tag">${escapeHTML(job.department)}</span>
            <span class="job-tag">${escapeHTML(job.type)}</span>
          </div>
        </div>
      </div>
      <div class="job-actions">
        <button type="button" class="job-btn job-btn-apply" data-action="view">View Details →</button>
        <button type="button" class="job-btn job-btn-view" data-action="apply">Apply Now</button>
      </div>
    </div>
  `).join('');
}

function setupJobFilters(container) {
  const filterBtns = document.querySelectorAll('.jobs-filter-btn');
  const searchInput = document.getElementById('jobsSearchInput');

  let currentDept = 'All';
  let searchQuery = '';

  function filterJobs() {
    let res = JOBS_DATA;
    if (currentDept !== 'All') {
      res = res.filter(j => j.department.toLowerCase().includes(currentDept.toLowerCase()));
    }
    if (searchQuery) {
      res = res.filter(j =>
        j.title.toLowerCase().includes(searchQuery) ||
        j.department.toLowerCase().includes(searchQuery) ||
        j.location.toLowerCase().includes(searchQuery) ||
        j.description.toLowerCase().includes(searchQuery)
      );
    }
    renderJobsList(res, container);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDept = btn.getAttribute('data-category') || 'All';
      filterJobs();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterJobs();
    });
  }
}

function openJobModal(job) {
  const respHtml = job.responsibilities.map(r => `<li>${escapeHTML(r)}</li>`).join('');
  const reqHtml = job.requirements.map(r => `<li>${escapeHTML(r)}</li>`).join('');

  const modalHtml = `
    <div class="job-modal-inner">
      <div class="jd-tags">
        <span class="job-tag jd-tag-dept">${escapeHTML(job.department)}</span>
        <span class="job-tag">${escapeHTML(job.type)}</span>
      </div>
      <h2 class="jd-title">${escapeHTML(job.title)}</h2>
      <div class="jd-meta">${PIN_ICON}${escapeHTML(job.location)} • Posted ${escapeHTML(job.postedDate)}</div>
      <p class="jd-desc">${escapeHTML(job.description)}</p>

      <div class="jd-cols">
        <div class="jd-block">
          <h4>Key Responsibilities</h4>
          <ul>${respHtml}</ul>
        </div>
        <div class="jd-block">
          <h4>Qualifications &amp; Requirements</h4>
          <ul>${reqHtml}</ul>
        </div>
      </div>
    </div>
  `;

  window.emcModal.open(modalHtml);
}

/* ==========================================================
   SHARE YOUR CV POPUP (opened from the hero button)
   ========================================================== */

const CV_MAX_SIZE = 10 * 1024 * 1024; // 10 MB
const CV_ALLOWED_EXT = ['pdf', 'doc', 'docx'];
const CV_EMAIL_RE = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/;
const CV_MOBILE_RE = /^[6-9]\d{9}$/; // 10-digit Indian mobile number
const CV_TEXT_FIELDS = ['first_name', 'email', 'mobile', 'location', 'experience', 'current_ctc', 'position'];

const UPLOAD_ICON = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M16 8l-4-4-4 4M12 4v12"/></svg>';

function cvField(label, name, placeholder, opts) {
  opts = opts || {};
  return '' +
    '<label class="apply-field" data-field="' + name + '">' +
      '<span>' + label + (opts.optional ? '' : ' <b>*</b>') + '</span>' +
      '<input type="' + (opts.type || 'text') + '" name="' + name + '" placeholder="' + placeholder + '"' +
        (opts.inputmode ? ' inputmode="' + opts.inputmode + '"' : '') +
        (opts.maxlength ? ' maxlength="' + opts.maxlength + '"' : '') +
        (opts.autocomplete ? ' autocomplete="' + opts.autocomplete + '"' : '') + '>' +
      '<small class="field-err"></small>' +
    '</label>';
}

function buildCvForm() {
  return '' +
    '<div class="cv-dialog" role="dialog" aria-modal="true" aria-labelledby="cvTitle">' +
      '<div class="cv-head">' +
        '<div class="cv-head-icon"><svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg></div>' +
        '<div class="cv-head-text"><h3 id="cvTitle">Share Your CV</h3><p>Fill in your details and upload your resume &middot</p></div>' +
        '<button type="button" class="cv-close" id="cvClose" aria-label="Close">&times;</button>' +
      '</div>' +

      '<form id="cvShareForm" class="cv-form" novalidate>' +
        '<div class="cv-row">' +
          cvField('First Name', 'first_name', 'e.g. Priya', { autocomplete: 'given-name' }) +
          cvField('Email ID', 'email', 'you@example.com', { type: 'email', autocomplete: 'email' }) +
        '</div>' +
        '<div class="cv-row">' +
          cvField('Mobile Number', 'mobile', 'e.g. 9876543210', { type: 'tel', inputmode: 'numeric', maxlength: 10, autocomplete: 'tel-national' }) +
          cvField('Current Location', 'location', 'e.g. Bhubaneswar, Odisha', { autocomplete: 'address-level2' }) +
        '</div>' +
        '<div class="cv-row">' +
          cvField('Years of Experience', 'experience', 'e.g. 3 or 3.5', { inputmode: 'decimal', maxlength: 4 }) +
          cvField('Current CTC <small class="field-sub">(per annum)</small>', 'current_ctc', 'e.g. 6.5', { inputmode: 'decimal', maxlength: 6, optional: true }) +
        '</div>' +
        '<div class="cv-row cv-row-full">' +
          cvField('Position Preferred', 'position', 'e.g. GIS Expert, Hydraulic Engineer', { optional: true }) +
        '</div>' +

        '<label class="apply-field" data-field="cover_letter">' +
          '<span class="cv-bullet-bar"><span>Cover Letter / Brief Profile</span>' +
            '<button type="button" class="cv-bullet-btn" id="cvBulletBtn">• Add bullet</button></span>' +
          '<textarea name="cover_letter" rows="5" maxlength="1500" placeholder="• Your key skills (e.g. ArcGIS, EPANET, AutoCAD)&#10;• Major projects you have worked on&#10;• Why you want to join Ecometrix"></textarea>' +
        '</label>' +

        '<div class="apply-field" data-field="cv">' +
          '<span>Upload CV / Resume <b>*</b></span>' +
          '<label class="cv-drop" id="cvDrop">' +
            '<input type="file" name="cv" id="cvFile" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document">' +
            '<span class="cv-file-btn">Choose File</span>' +
            '<span class="cv-file-name" id="cvFileName">No file chosen</span>' +
            '<button type="button" class="cv-remove" id="cvRemove" aria-label="Remove file">&times;</button>' +
          '</label>' +
          '<small class="field-hint" id="cvFileSub">PDF, DOC or DOCX &middot; max 10 MB</small>' +
          '<small class="field-err"></small>' +
        '</div>' +

        '<div id="cvFormMsg" class="apply-msg" role="alert"></div>' +

        '<div class="cv-actions">' +
          '<span class="apply-note">Your details are only used for hiring at Ecometrix.</span>' +
          '<button type="submit" class="apply-submit" id="cvSubmitBtn">Send CV →</button>' +
        '</div>' +
      '</form>' +
    '</div>';
}

function setCvError(form, name, text) {
  const wrap = form.querySelector('[data-field="' + name + '"]');
  if (!wrap) return;
  const err = wrap.querySelector('.field-err');
  if (text) {
    wrap.classList.add('has-error');
    err.textContent = text;
  } else {
    wrap.classList.remove('has-error');
    err.textContent = '';
  }
}

function formatFileSize(bytes) {
  return bytes < 1024 * 1024
    ? Math.max(1, Math.round(bytes / 1024)) + ' KB'
    : (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function validateCvFile(file) {
  if (!file) return 'Please upload your CV / Resume.';
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (CV_ALLOWED_EXT.indexOf(ext) === -1) return 'Only PDF, DOC or DOCX files are allowed.';
  if (file.size > CV_MAX_SIZE) return 'File is too large (' + formatFileSize(file.size) + '). Maximum allowed size is 10 MB.';
  if (file.size === 0) return 'This file is empty. Please choose another file.';
  return '';
}

function validateCvForm(form) {
  const v = {};
  CV_TEXT_FIELDS.forEach(n => { v[n] = form.elements[n].value.trim(); });
  const errors = {};

  if (!v.first_name) errors.first_name = 'Please enter your first name.';
  else if (!/^[A-Za-z][A-Za-z .'\-]{0,49}$/.test(v.first_name)) errors.first_name = 'Name can contain only letters.';

  if (!v.email) errors.email = 'Please enter your email ID.';
  else if (!CV_EMAIL_RE.test(v.email)) errors.email = 'Enter a valid email, e.g. name@example.com';

  if (!v.mobile) errors.mobile = 'Please enter your mobile number.';
  else if (!CV_MOBILE_RE.test(v.mobile)) errors.mobile = 'Enter a valid 10 digit mobile number.';

  if (!v.location) errors.location = 'Please enter your current location.';

  if (!v.experience) errors.experience = 'Please enter your years of experience.';
  else if (!/^\d{1,2}(\.\d)?$/.test(v.experience) || parseFloat(v.experience) > 50) errors.experience = 'Enter a number, e.g. 3 or 3.5';

  if (v.current_ctc && !/^\d{1,3}(\.\d{1,2})?$/.test(v.current_ctc)) errors.current_ctc = 'Enter your CTC per annum, e.g. 6.5';

  const fileErr = validateCvFile(form.elements.cv.files[0]);
  if (fileErr) errors.cv = fileErr;

  return errors;
}

function showCvMsg(text, ok) {
  const el = document.getElementById('cvFormMsg');
  el.className = 'apply-msg ' + (ok ? 'ok' : 'err');
  el.textContent = text;
  el.style.display = 'block';
}

function bindCvInputRules(form) {
  // Mobile: digits only, max 10
  form.elements.mobile.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
  });

  // Email: no spaces allowed
  form.elements.email.addEventListener('input', function () {
    this.value = this.value.replace(/\s/g, '');
  });

  // Experience and CTC: digits and a single decimal point only
  ['experience', 'current_ctc'].forEach(n => {
    form.elements[n].addEventListener('input', function () {
      let val = this.value.replace(/[^\d.]/g, '');
      const i = val.indexOf('.');
      if (i !== -1) val = val.slice(0, i + 1) + val.slice(i + 1).replace(/\./g, '');
      this.value = val;
    });
  });

  // First name: letters, space, dot, apostrophe and hyphen only
  form.elements.first_name.addEventListener('input', function () {
    this.value = this.value.replace(/[^A-Za-z .'\-]/g, '');
  });

  // Clear a field's error as soon as the user edits it
  Array.prototype.forEach.call(form.querySelectorAll('input[name], textarea'), el => {
    el.addEventListener('input', () => setCvError(form, el.name, ''));
  });

  // Validate a field when it loses focus
  CV_TEXT_FIELDS.forEach(n => {
    form.elements[n].addEventListener('blur', function () {
      if (!this.value.trim()) return;
      const errors = validateCvForm(form);
      setCvError(form, n, errors[n] || '');
    });
  });
}

function bindCvBullets(form) {
  bindBullets(form.elements.cover_letter, document.getElementById('cvBulletBtn'));
}

// Bullet support for any textarea (used by Share CV cover letter and Apply message)
function bindBullets(ta, btn) {
  // Bullet button: insert a bullet at the cursor (on a new line if needed)
  btn.addEventListener('click', () => {
    const pos = ta.selectionStart;
    const before = ta.value.slice(0, pos);
    const after = ta.value.slice(pos);
    const atLineStart = before === '' || before.slice(-1) === '\n';
    const ins = (atLineStart ? '' : '\n') + '• ';
    ta.value = before + ins + after;
    ta.focus();
    ta.selectionStart = ta.selectionEnd = pos + ins.length;
  });

  // Enter on a bullet line continues the list; Enter on an empty bullet ends it
  ta.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.shiftKey) return;
    const pos = ta.selectionStart;
    const lineStart = ta.value.lastIndexOf('\n', pos - 1) + 1;
    const line = ta.value.slice(lineStart, pos);
    if (line.indexOf('• ') !== 0) return;
    e.preventDefault();
    if (line === '• ') {
      ta.value = ta.value.slice(0, lineStart) + ta.value.slice(pos);
      ta.selectionStart = ta.selectionEnd = lineStart;
    } else {
      ta.value = ta.value.slice(0, pos) + '\n• ' + ta.value.slice(ta.selectionEnd);
      ta.selectionStart = ta.selectionEnd = pos + 3;
    }
  });

  // Typing "- " or "* " at the start of a line turns it into a bullet
  ta.addEventListener('input', () => {
    const pos = ta.selectionStart;
    const lineStart = ta.value.lastIndexOf('\n', pos - 1) + 1;
    const line = ta.value.slice(lineStart, pos);
    if (line === '- ' || line === '* ') {
      ta.value = ta.value.slice(0, lineStart) + '• ' + ta.value.slice(pos);
      ta.selectionStart = ta.selectionEnd = lineStart + 2;
    }
  });
}

function bindCvFile(form) {
  const drop = document.getElementById('cvDrop');
  const input = document.getElementById('cvFile');
  const nameEl = document.getElementById('cvFileName');
  const subEl = document.getElementById('cvFileSub');
  const removeBtn = document.getElementById('cvRemove');
  const defaultName = nameEl.innerHTML;
  const defaultSub = subEl.innerHTML;

  function reset() {
    input.value = '';
    drop.classList.remove('has-file');
    nameEl.innerHTML = defaultName;
    subEl.innerHTML = defaultSub;
  }

  function handleFile() {
    const file = input.files[0];
    if (!file) { reset(); return; }
    const err = validateCvFile(file);
    if (err) { reset(); setCvError(form, 'cv', err); return; }
    setCvError(form, 'cv', '');
    drop.classList.add('has-file');
    nameEl.textContent = file.name;
    subEl.textContent = formatFileSize(file.size) + ' · ready to send';
  }

  input.addEventListener('change', handleFile);

  removeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    reset();
  });

  // Drag and drop support
  ['dragenter', 'dragover'].forEach(ev => {
    drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('drag'); });
  });
  ['dragleave', 'drop'].forEach(ev => {
    drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('drag'); });
  });
  drop.addEventListener('drop', (e) => {
    if (e.dataTransfer && e.dataTransfer.files.length) {
      input.files = e.dataTransfer.files;
      handleFile();
    }
  });
}

function submitCv(form) {
  const errors = validateCvForm(form);
  CV_TEXT_FIELDS.concat('cv').forEach(n => setCvError(form, n, errors[n] || ''));

  if (Object.keys(errors).length) {
    showCvMsg('Please correct the highlighted fields.', false);
    const first = form.querySelector('.has-error input, .has-error textarea');
    if (first) first.focus();
    return;
  }

  const btn = document.getElementById('cvSubmitBtn');
  btn.disabled = true;
  btn.textContent = 'Sending...';
  document.getElementById('cvFormMsg').style.display = 'none';

  const fd = new FormData(form);
  fd.set('mobile', '+91' + form.elements.mobile.value.trim());

  // multipart upload: the browser sets the Content-Type header itself
  fetch(CV_ENDPOINT, { method: 'POST', body: fd })
    .then(res => {
      if (!res.ok) throw new Error('Server error ' + res.status);
      return res.json().catch(() => ({}));
    })
    .then(() => {
      form.reset();
      btn.textContent = 'Sent ✓';
      showCvMsg('Thank you! Your CV has been received. Our HR team will contact you soon.', true);
      setTimeout(closeCvModal, 2800);
    })
    .catch(() => {
      btn.disabled = false;
      btn.textContent = 'Send CV →';
      const g = n => form.elements[n].value.trim();
      const subject = encodeURIComponent('CV Submission' + (g('position') ? ': ' + g('position') : ''));
      const body = encodeURIComponent(
        'Name: ' + g('first_name') + '\nEmail: ' + g('email') + '\nMobile: ' + g('mobile') +
        '\nLocation: ' + g('location') + '\nExperience: ' + g('experience') + ' yrs' +
        '\nCurrent CTC (per annum): ' + g('current_ctc') + '\nPreferred Position: ' + g('position') +
        '\n\n' + g('cover_letter')
      );
      const el = document.getElementById('cvFormMsg');
      el.className = 'apply-msg err';
      el.style.display = 'block';
      el.innerHTML = 'We couldn\'t send your CV online. Please try again, or ' +
        '<a href="mailto:' + HR_EMAIL + '?subject=' + subject + '&body=' + body + '">email us</a> (attach your CV).';
    });
}

let cvPrevOverflow = '';

function onCvKey(e) {
  if (e.key === 'Escape') closeCvModal();
}

function closeCvModal() {
  const overlay = document.getElementById('cvOverlay');
  if (overlay) overlay.remove();
  document.body.style.overflow = cvPrevOverflow;
  document.removeEventListener('keydown', onCvKey);
}

// Opens one overlay + one dialog box. Only one popup can be open at a time.
function openPopup(html) {
  if (document.getElementById('cvOverlay')) return null;

  const overlay = document.createElement('div');
  overlay.id = 'cvOverlay';
  overlay.className = 'cv-overlay';
  overlay.innerHTML = html;
  document.body.appendChild(overlay);

  cvPrevOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', onCvKey);

  overlay.addEventListener('mousedown', (e) => {
    if (e.target === overlay) closeCvModal();
  });
  document.getElementById('cvClose').addEventListener('click', closeCvModal);
  return overlay;
}

function openCvModal() {
  if (!openPopup(buildCvForm())) return;

  const form = document.getElementById('cvShareForm');
  bindCvInputRules(form);
  bindCvBullets(form);
  bindCvFile(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitCv(form);
  });
  form.elements.first_name.focus();
}

/* ==========================================================
   APPLY NOW POPUP (mail-style: From / To / Subject / Message / Attachment)
   ========================================================== */

// Endpoint that receives the application (multipart/form-data with the CV file)
const APPLY_ENDPOINT = '/api/jobs/apply';

function buildApplyForm(job) {
  const subject = 'Application for ' + job.title;
  const clip = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/></svg>';
  const plane = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';

  return '' +
    '<div class="cv-dialog" role="dialog" aria-modal="true" aria-labelledby="cvTitle">' +
      '<div class="cv-head">' +
        '<div class="cv-head-icon"><svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></div>' +
        '<div class="cv-head-text"><h3 id="cvTitle">Apply For This Position</h3><p>' + escapeHTML(job.title) + '</p></div>' +
        '<button type="button" class="cv-close" id="cvClose" aria-label="Close">&times;</button>' +
      '</div>' +

      '<form id="jobApplyForm" class="cv-form mail-form" novalidate>' +
        '<input type="hidden" name="job_id" value="' + job.id + '">' +
        '<input type="hidden" name="job_title" value="' + escapeHTML(job.title) + '">' +

        '<div class="mail-field" data-field="email">' +
          '<div class="mail-row">' +
            '<span class="mail-label">From</span>' +
            '<input type="email" name="email" placeholder="Your email ID (e.g. you@example.com)" autocomplete="email">' +
          '</div>' +
          '<small class="field-err"></small>' +
        '</div>' +

        '<div class="mail-field">' +
          '<div class="mail-row">' +
            '<span class="mail-label">To</span>' +
            '<span class="mail-chip"><span class="mail-avatar">E</span>Ecometrix HR &lt;' + escapeHTML(HR_EMAIL) + '&gt;</span>' +
          '</div>' +
        '</div>' +

        '<div class="mail-field">' +
          '<div class="mail-row">' +
            '<span class="mail-label">Subject</span>' +
            '<input type="text" name="subject" value="' + escapeHTML(subject) + '" readonly>' +
          '</div>' +
        '</div>' +

        '<div class="mail-bullet-bar">' +
          '<button type="button" class="cv-bullet-btn" id="mailBulletBtn">• Add bullet</button>' +
        '</div>' +

        '<div class="mail-body-wrap">' +
          '<textarea class="mail-body" name="message" rows="8" maxlength="1500" aria-label="Message" placeholder="Cover Letter"></textarea>' +
          '<span class="mail-grip" id="mailGrip" title="Drag to resize" aria-hidden="true"></span>' +
        '</div>' +

        '<div class="mail-field" data-field="cv">' +
          '<label class="mail-attach" id="cvDrop">' +
            '<input type="file" name="cv" id="cvFile" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document">' +
            '<span class="mail-attach-ico">' + clip + '</span>' +
            '<span class="mail-attach-text">' +
              '<span class="mail-attach-name" id="cvFileName">Attach your CV / Resume <b>*</b></span>' +
              '<span class="mail-attach-sub" id="cvFileSub">PDF, DOC or DOCX &middot; max 10 MB</span>' +
            '</span>' +
            '<button type="button" class="mail-attach-remove" id="cvRemove" aria-label="Remove file">&times;</button>' +
          '</label>' +
          '<small class="field-err"></small>' +
        '</div>' +

        '<div id="cvFormMsg" class="apply-msg" role="alert"></div>' +
      '</form>' +

      '<div class="mail-toolbar">' +
        '<button type="submit" form="jobApplyForm" class="mail-send" id="cvSubmitBtn">Send ' + plane + '</button>' +
        '<span class="mail-tip">Your details are only used for hiring at Ecometrix.</span>' +
      '</div>' +
    '</div>';
}

function validateApplyForm(form) {
  const errors = {};
  const email = form.elements.email.value.trim();

  if (!email) errors.email = 'Please enter your email ID.';
  else if (!CV_EMAIL_RE.test(email)) errors.email = 'Enter a valid email, e.g. name@example.com';

  const fileErr = validateCvFile(form.elements.cv.files[0]);
  if (fileErr) errors.cv = fileErr;

  return errors;
}

function submitApply(form, job) {
  const errors = validateApplyForm(form);
  ['email', 'cv'].forEach(n => setCvError(form, n, errors[n] || ''));

  if (Object.keys(errors).length) {
    showCvMsg('Please correct the highlighted fields.', false);
    const first = form.querySelector('.has-error input');
    if (first) first.focus();
    return;
  }

  const btn = document.getElementById('cvSubmitBtn');
  btn.disabled = true;
  btn.dataset.label = btn.innerHTML;
  btn.textContent = 'Sending...';
  document.getElementById('cvFormMsg').style.display = 'none';

  // multipart upload: the browser sets the Content-Type header itself
  fetch(APPLY_ENDPOINT, { method: 'POST', body: new FormData(form) })
    .then(res => {
      if (!res.ok) throw new Error('Server error ' + res.status);
      return res.json().catch(() => ({}));
    })
    .then(() => {
      form.reset();
      btn.textContent = 'Sent ✓';
      showCvMsg('Application sent successfully! EMC HR team will get in touch soon.', true);
      setTimeout(closeCvModal, 2800);
    })
    .catch(() => {
      btn.disabled = false;
      btn.innerHTML = btn.dataset.label;
      const subject = encodeURIComponent('Application for ' + job.title);
      const body = encodeURIComponent(
        'Position: ' + job.title + '\nEmail: ' + form.elements.email.value.trim() +
        '\n\n' + form.elements.message.value
      );
      const el = document.getElementById('cvFormMsg');
      el.className = 'apply-msg err';
      el.style.display = 'block';
      el.innerHTML = 'We couldn\'t send your application online. Please try again, or ' +
        '<a href="mailto:' + HR_EMAIL + '?subject=' + subject + '&body=' + body + '">email us</a> (attach your CV).';
    });
}

// Drag handle to resize the message box (works with mouse and touch)
function bindMailResize(textarea, grip) {
  const MIN_H = 120;
  const MAX_H = 600;
  let startY = 0;
  let startH = 0;

  grip.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    startY = e.clientY;
    startH = textarea.offsetHeight;
    grip.setPointerCapture(e.pointerId);
  });

  grip.addEventListener('pointermove', (e) => {
    if (!grip.hasPointerCapture(e.pointerId)) return;
    const h = Math.min(MAX_H, Math.max(MIN_H, startH + (e.clientY - startY)));
    textarea.style.height = h + 'px';
  });
}

function openApplyPopup(job) {
  if (!openPopup(buildApplyForm(job))) return;

  const form = document.getElementById('jobApplyForm');

  // Email: no spaces allowed; clear error while typing
  form.elements.email.addEventListener('input', function () {
    this.value = this.value.replace(/\s/g, '');
    setCvError(form, 'email', '');
  });
  form.elements.email.addEventListener('blur', function () {
    if (!this.value.trim()) return;
    setCvError(form, 'email', validateApplyForm(form).email || '');
  });

  bindMailResize(form.elements.message, document.getElementById('mailGrip'));
  bindBullets(form.elements.message, document.getElementById('mailBulletBtn'));
  bindCvFile(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitApply(form, job);
  });
  form.elements.email.focus();
}
