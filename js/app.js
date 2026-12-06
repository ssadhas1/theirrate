/* ==========================================
   TheirRate — Form Logic
   ========================================== */

let currentStep = 1;
let selectedExperience = null;
let uploadedFiles = [];

// ---- Init ----

document.addEventListener('DOMContentLoaded', () => {
  populateStates();
  populateDepartments();
  populatePaymentCategories();
  document.getElementById('payment-category').addEventListener('change', onPaymentCategoryChange);
  renderExperienceOptions();
  initFileUpload();
  initDateInputs();
  initFeedbackCheckboxes();
  initReportOfficials();
  animateCounters();

  document.getElementById('state-select').addEventListener('change', onStateChange);
  document.getElementById('district-select').addEventListener('change', onDistrictChange);
  document.getElementById('taluk-select').addEventListener('change', onTalukSelectChange);
  document.getElementById('dept-select').addEventListener('change', onDeptChange);
  document.getElementById('official-desig-select').addEventListener('change', onDesigChange);
  document.getElementById('task-type').addEventListener('change', onTaskTypeChange);
});

// ---- Location Dropdowns ----

function populateStates() {
  const sel = document.getElementById('state-select');
  const statesGrp = document.createElement('optgroup');
  statesGrp.label = 'States';
  INDIA_STATE_NAMES.forEach(s => {
    const o = document.createElement('option');
    o.value = s; o.textContent = s;
    statesGrp.appendChild(o);
  });
  sel.appendChild(statesGrp);

  const utGrp = document.createElement('optgroup');
  utGrp.label = 'Union Territories';
  INDIA_UT_NAMES.forEach(s => {
    const o = document.createElement('option');
    o.value = s; o.textContent = s;
    utGrp.appendChild(o);
  });
  sel.appendChild(utGrp);
}

function onStateChange() {
  const state = document.getElementById('state-select').value;
  const distSel = document.getElementById('district-select');
  distSel.innerHTML = '<option value="">— Select District —</option>';
  distSel.disabled = !state;
  if (state) {
    (INDIA_DISTRICTS[state] || []).forEach(d => {
      const o = document.createElement('option');
      o.value = d; o.textContent = d;
      distSel.appendChild(o);
    });
  }
  resetTalukField();
}

function onDistrictChange() {
  const state    = document.getElementById('state-select').value;
  const district = document.getElementById('district-select').value;
  const talukSel  = document.getElementById('taluk-select');
  const freeInput = document.getElementById('taluk-other');
  resetTalukField();
  if (!district) return;

  const taluks = (INDIA_TALUKS[state] || {})[district] || [];
  if (taluks.length > 0) {
    talukSel.options[0].textContent = '— Select Taluk (optional) —';
    taluks.forEach(t => {
      const o = document.createElement('option');
      o.value = t; o.textContent = t;
      talukSel.appendChild(o);
    });
    const other = document.createElement('option');
    other.value = '__other__'; other.textContent = 'Other (specify)';
    talukSel.appendChild(other);
    talukSel.disabled = false;
  } else {
    // No taluk data for this district — show free-text input directly
    talukSel.style.display = 'none';
    freeInput.style.display = '';
    freeInput.placeholder = 'Enter taluk / tehsil / block / mandal (optional)';
  }
}

function onTalukSelectChange() {
  const otherInput = document.getElementById('taluk-other');
  if (this.value === '__other__') {
    otherInput.style.display = '';
    otherInput.focus();
  } else {
    otherInput.style.display = 'none';
    otherInput.value = '';
  }
}

function resetTalukField() {
  const talukSel  = document.getElementById('taluk-select');
  const otherInput = document.getElementById('taluk-other');
  talukSel.innerHTML = '<option value="">— Select District first —</option>';
  talukSel.style.display = '';
  talukSel.disabled = true;
  otherInput.style.display = 'none';
  otherInput.value = '';
}

function getTaluk() {
  const talukSel = document.getElementById('taluk-select');
  if (talukSel.style.display === 'none') return getVal('taluk-other');
  const sel = talukSel.value;
  return sel === '__other__' ? getVal('taluk-other') : sel;
}

function populateDepartments() {
  const sel = document.getElementById('dept-select');
  DEPARTMENTS.forEach(d => {
    const o = document.createElement('option');
    o.value = d;
    o.textContent = d;
    sel.appendChild(o);
  });
}

function populatePaymentCategories() {
  // categories are static in HTML; nothing to populate dynamically
}

function onPaymentCategoryChange() {
  const category  = this.value;
  const subGroup  = document.getElementById('payment-submode-group');
  const subSel    = document.getElementById('payment-submode');
  const amtGroup  = document.getElementById('payment-amount-group');
  const amtInput  = document.getElementById('payment-amount');
  const labelText = document.getElementById('payment-amount-label-text');
  const reqSpan   = document.getElementById('payment-amount-req');
  const optSpan   = document.getElementById('payment-amount-opt');

  subSel.innerHTML = '<option value="">— Select Type —</option>';
  amtInput.value   = '';

  if (!category) {
    subGroup.style.display = 'none';
    subSel.disabled        = true;
    amtGroup.style.display = 'none';
    return;
  }

  (PAYMENT_SUBCHOICES[category] || []).forEach(s => {
    const o = document.createElement('option');
    o.value = s; o.textContent = s;
    subSel.appendChild(o);
  });
  subSel.disabled        = false;
  subGroup.style.display = '';
  amtGroup.style.display = '';

  const isCash = (category === 'Money / Cash');
  labelText.textContent   = isCash ? 'Amount' : 'Approximate Value';
  reqSpan.style.display   = isCash ? '' : 'none';
  optSpan.style.display   = isCash ? 'none' : '';
  amtInput.min            = isCash ? '1' : '0';
}

// ---- Department → Designation + Task ----

function onDeptChange() {
  const dept = document.getElementById('dept-select').value;
  populateDesignations(dept);
  populateTasks(dept);
  // Reset "other" fields
  document.getElementById('desig-other-group').style.display = 'none';
  document.getElementById('official-desig-other').value = '';
  document.getElementById('task-other-group').style.display = 'none';
  document.getElementById('task-other').value = '';
}

function populateDesignations(dept) {
  const sel = document.getElementById('official-desig-select');
  sel.innerHTML = '<option value="">— Select Designation —</option>';
  if (!dept) return;

  const list = DEPT_DESIGNATIONS[dept] || DEPT_DESIGNATIONS['Other / Not Listed'];
  list.forEach(d => {
    const o = document.createElement('option');
    o.value = d;
    o.textContent = d;
    sel.appendChild(o);
  });

  // Always ensure "Other (specify)" is last
  if (!list.includes('Other (specify)')) {
    const o = document.createElement('option');
    o.value = 'Other (specify)';
    o.textContent = 'Other (specify)';
    sel.appendChild(o);
  }
}

function populateTasks(dept) {
  const sel = document.getElementById('task-type');
  sel.innerHTML = '<option value="">— What was the bribe for? —</option>';

  if (!dept) {
    sel.disabled = true;
    sel.innerHTML = '<option value="">— Select department in Step 1 first —</option>';
    return;
  }

  sel.disabled = false;
  const list = DEPT_TASKS[dept] || DEPT_TASKS['Other / Not Listed'];
  list.forEach(t => {
    const o = document.createElement('option');
    o.value = t;
    o.textContent = t;
    sel.appendChild(o);
  });

  // Always add "Other (specify)" option
  const o = document.createElement('option');
  o.value = 'Other (specify)';
  o.textContent = 'Other (specify)';
  sel.appendChild(o);
}

function onDesigChange() {
  const val = document.getElementById('official-desig-select').value;
  document.getElementById('desig-other-group').style.display =
    val === 'Other (specify)' ? 'flex' : 'none';
}

function onTaskTypeChange() {
  const val = document.getElementById('task-type').value;
  document.getElementById('task-other-group').style.display =
    val === 'Other (specify)' ? 'flex' : 'none';
}

// ---- Date Input (DD/MM/YYYY masking + calendar picker) ----

function initOneDateInput(prefix) {
  const display = document.getElementById(prefix + '-date-display');
  const native  = document.getElementById(prefix + '-date-native');
  const hidden  = document.getElementById(prefix + '-date');

  const today = new Date().toISOString().split('T')[0];
  native.max = today;

  display.addEventListener('input', function () {
    let raw = this.value.replace(/\D/g, '').slice(0, 8);
    let formatted = raw;
    if (raw.length > 2) formatted = raw.slice(0, 2) + ' / ' + raw.slice(2);
    if (raw.length > 4) formatted = raw.slice(0, 2) + ' / ' + raw.slice(2, 4) + ' / ' + raw.slice(4);
    this.value = formatted;

    if (raw.length === 8) {
      const dd = raw.slice(0, 2), mm = raw.slice(2, 4), yyyy = raw.slice(4);
      const iso = `${yyyy}-${mm}-${dd}`;
      const d = new Date(iso);
      if (!isNaN(d) && d <= new Date()) {
        hidden.value = iso;
        this.classList.remove('error');
      } else {
        hidden.value = '';
        if (raw.length === 8) this.classList.add('error');
      }
    } else {
      hidden.value = '';
    }
  });

  display.addEventListener('keydown', function (e) {
    if (e.key === 'Backspace') {
      const val = this.value;
      if (val.endsWith(' / ')) {
        e.preventDefault();
        this.value = val.slice(0, -3);
      }
    }
  });

  native.addEventListener('change', function () {
    if (!this.value) return;
    const [yyyy, mm, dd] = this.value.split('-');
    display.value = `${dd} / ${mm} / ${yyyy}`;
    hidden.value = this.value;
    display.classList.remove('error');
  });

  display.closest('.date-wrap').querySelector('.date-icon-btn').addEventListener('click', () => {
    try { native.showPicker(); } catch (_) { native.click(); }
  });
}

function initDateInputs() {
  initOneDateInput('bribe-asked');
  initOneDateInput('bribe-given');
}

// ---- Feedback Checkboxes (max 3) ----

function initReportOfficials() {
  const toggle = document.getElementById('report-officials-toggle');
  const panel  = document.getElementById('report-officials-panel');
  toggle.addEventListener('change', () => {
    panel.style.display = toggle.checked ? '' : 'none';
  });
}

function initFeedbackCheckboxes() {
  const boxes = document.querySelectorAll('.fb-check');
  const hint  = document.getElementById('fb-hint');
  boxes.forEach(cb => {
    cb.addEventListener('change', () => {
      const checked = document.querySelectorAll('.fb-check:checked');
      if (checked.length > 3) {
        cb.checked = false;
      }
      const count = document.querySelectorAll('.fb-check:checked').length;
      hint.textContent = count === 0 ? '' : `${count} of 3 selected`;
      boxes.forEach(b => {
        const card = b.closest('.fb-option').querySelector('.fb-card');
        if (b.checked) card.classList.add('selected');
        else card.classList.remove('selected');
        if (count >= 3 && !b.checked) b.disabled = true;
        else b.disabled = false;
      });
    });
  });
}

function getFeedbackValues() {
  return Array.from(document.querySelectorAll('.fb-check:checked')).map(cb => cb.value);
}

// ---- Experience Rating ----

function renderExperienceOptions() {
  const grid = document.getElementById('exp-grid');
  EXPERIENCE_OPTIONS.forEach(opt => {
    const card = document.createElement('div');
    card.className = 'exp-card';
    card.dataset.value = opt.value;
    card.innerHTML = `
      <div class="exp-icon">${opt.icon}</div>
      <div class="exp-name">${opt.label}</div>
      <div class="exp-desc">${opt.desc}</div>
    `;
    card.addEventListener('click', () => selectExperience(opt.value));
    grid.appendChild(card);
  });
}

function selectExperience(value) {
  selectedExperience = value;
  document.querySelectorAll('.exp-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.value === value);
  });
}

// ---- File Upload ----

function initFileUpload() {
  const zone  = document.getElementById('upload-zone');
  const input = document.getElementById('file-input');

  zone.addEventListener('click', () => input.click());
  input.addEventListener('change', e => handleFiles(e.target.files));

  zone.addEventListener('dragover', e => {
    e.preventDefault();
    zone.classList.add('drag-over');
  });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('drag-over');
    handleFiles(e.dataTransfer.files);
  });
}

function handleFiles(files) {
  Array.from(files).forEach(file => {
    if (file.size > 10 * 1024 * 1024) { alert(`"${file.name}" exceeds 10 MB limit.`); return; }
    if (uploadedFiles.length >= 8) { alert('Maximum 8 files allowed.'); return; }
    uploadedFiles.push(file);
  });
  renderPreviews();
}

function renderPreviews() {
  const grid = document.getElementById('preview-grid');
  grid.innerHTML = '';
  uploadedFiles.forEach((file, idx) => {
    const ext  = file.name.split('.').pop().toUpperCase();
    const item = document.createElement('div');
    item.className = 'preview-item';
    item.innerHTML = `
      <span style="font-size:10px;color:var(--red);font-family:var(--font-mono);flex-shrink:0">${ext}</span>
      <span class="preview-name" title="${file.name}">${file.name}</span>
      <span class="preview-remove" onclick="removeFile(${idx})">×</span>
    `;
    grid.appendChild(item);
  });
}

function removeFile(idx) {
  uploadedFiles.splice(idx, 1);
  renderPreviews();
}

// ---- Step Navigation ----

function goToStep(n) {
  if (n > currentStep && !validateStep(currentStep)) return;

  // On entering Step 2, populate dept-specific fields
  if (n === 2) {
    const dept = document.getElementById('dept-select').value;
    if (dept) {
      populateDesignations(dept);
      populateTasks(dept);
    }
  }

  document.querySelectorAll('.form-step').forEach((s, i) => {
    s.classList.toggle('active', i + 1 === n);
  });
  document.querySelectorAll('.step-item').forEach((s, i) => {
    const stepN = i + 1;
    s.classList.remove('active', 'done');
    if (stepN === n) s.classList.add('active');
    else if (stepN < n) s.classList.add('done');
  });

  currentStep = n;
  document.getElementById('report-form-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---- Validation ----

function validateStep(step) {
  clearErrors();
  let valid = true;

  if (step === 1) {
    if (!getVal('state-select'))    { showError('state-select', 'Please select a state or union territory'); valid = false; }
    if (!getVal('district-select')) { showError('district-select', 'Please select a district'); valid = false; }
    if (!getVal('dept-select'))     { showError('dept-select', 'Please select a department'); valid = false; }
  }

  if (step === 2) {
    if (!getVal('bribe-asked-date')) { showError('bribe-asked-date-display', 'Please enter the date the bribe was asked (DD/MM/YYYY)'); valid = false; }
    if (!getVal('task-type'))       { showError('task-type', 'Please select the task / purpose'); valid = false; }
    const paymentCat = getVal('payment-category');
    if (!paymentCat) { showError('payment-category', 'Please select mode of payment'); valid = false; }
    if (paymentCat && !getVal('payment-submode')) { showError('payment-submode', 'Please specify the payment type'); valid = false; }
    if (paymentCat === 'Money / Cash') {
      if (!getVal('payment-amount') || parseFloat(getVal('payment-amount')) <= 0) {
        showError('payment-amount', 'Please enter the amount'); valid = false;
      }
    }
  }

  return valid;
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('error');
  const err = document.createElement('div');
  err.className = 'error-msg';
  err.textContent = msg;
  el.closest('.form-group, .date-wrap') ? el.closest('.form-group, .date-wrap').appendChild(err) : el.parentNode.appendChild(err);
}

function clearErrors() {
  document.querySelectorAll('.error').forEach(e => e.classList.remove('error'));
  document.querySelectorAll('.error-msg').forEach(e => e.remove());
}

// ---- Designation value helper ----

function getDesignation() {
  const sel = document.getElementById('official-desig-select').value;
  if (sel === 'Other (specify)') return getVal('official-desig-other');
  return sel;
}

function getTask() {
  const sel = document.getElementById('task-type').value;
  if (sel === 'Other (specify)') return getVal('task-other');
  return sel;
}

// ---- Supabase helpers ----

const SUBMIT_ICON = `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1a5 5 0 0 0-5 5v1H2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-1V6a5 5 0 0 0-5-5zm3 6H5V6a3 3 0 0 1 6 0v1zM8 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg> Submit Report`;

function isSupabaseConfigured() {
  return typeof SUPABASE_URL !== 'undefined' && !SUPABASE_URL.includes('YOUR_PROJECT_ID');
}

async function submitToSupabase(report, files) {
  const payload = {
    id:                  report.id,
    created_at:          report.timestamp,
    district:            report.location.district,
    taluk:               report.location.taluk,
    department:          report.location.department,
    official_name:       report.incident.officialName,
    designation:         report.incident.designation,
    incident_date:       report.incident.date || null,
    task:                report.incident.task,
    amount:              report.incident.amount,
    payment_mode:        report.incident.paymentMode,
    transaction_details: report.evidence.transactionDetails,
    experience:          report.evidence.experience,
    comments:            report.evidence.comments,
    feedback:            report.feedback,
    anonymous:           report.anonymous
  };

  const res = await fetch(API_REPORTS, {
    method:  'POST',
    headers: {
      'apikey':        SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type':  'application/json',
      'Prefer':        'return=minimal'
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(await res.text() || 'Submission failed');

  // Upload evidence files (non-fatal if individual file fails)
  for (const file of files) {
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      await fetch(`${API_STORAGE}/${report.id}/${safeName}`, {
        method:  'POST',
        headers: {
          'apikey':        SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type':  file.type || 'application/octet-stream'
        },
        body: file
      });
    } catch (_) { /* report already saved; file upload failure is non-fatal */ }
  }
}

async function fetchLiveStats() {
  if (!isSupabaseConfigured()) return null;
  try {
    const res = await fetch(API_STATS, {
      method:  'POST',
      headers: {
        'apikey':        SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type':  'application/json'
      },
      body: '{}'
    });
    return res.ok ? await res.json() : null;
  } catch (_) { return null; }
}

// ---- Submit ----

async function submitReport() {
  const btn = document.querySelector('#form-step-4 .btn-submit');
  btn.disabled = true;
  btn.textContent = 'Submitting…';

  const report = {
    id:        generateId(),
    timestamp: new Date().toISOString(),
    location: {
      state:      getVal('state-select'),
      district:   getVal('district-select'),
      taluk:      getTaluk(),
      department: getVal('dept-select')
    },
    incident: {
      officialName: getVal('official-name'),
      designation:  getDesignation(),
      dateAsked:        getVal('bribe-asked-date'),
      dateAskedDisplay: getVal('bribe-asked-date-display'),
      timeAsked:        getVal('bribe-asked-time'),
      dateGiven:        getVal('bribe-given-date'),
      dateGivenDisplay: getVal('bribe-given-date-display'),
      timeGiven:        getVal('bribe-given-time'),
      task:         getTask(),
      amount:      parseFloat(getVal('payment-amount')) || 0,
      paymentMode: getVal('payment-category') + (getVal('payment-submode') ? ' — ' + getVal('payment-submode') : '')
    },
    evidence: {
      transactionDetails: getVal('transaction-details'),
      experience:         selectedExperience,
      comments:           getVal('additional-comments'),
      fileCount:          uploadedFiles.length,
      reportTo:           [...document.querySelectorAll('.official-check:checked')].map(c => c.value)
    },
    feedback:  getFeedbackValues(),
    anonymous: true
  };

  try {
    if (isSupabaseConfigured()) {
      await submitToSupabase(report, uploadedFiles);
    } else {
      // Dev fallback: localStorage
      const existing = JSON.parse(localStorage.getItem('theirrate_reports') || '[]');
      existing.push(report);
      localStorage.setItem('theirrate_reports', JSON.stringify(existing));
    }
    showSuccess(report.id);
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = SUBMIT_ICON;
    alert('Submission failed — please try again.\n\n' + err.message);
  }
}

function showSuccess(reportId) {
  document.getElementById('form-wrapper').style.display = 'none';
  document.getElementById('steps-wrap').style.display   = 'none';
  document.getElementById('success-screen').classList.add('active');
  document.getElementById('report-id-display').textContent = reportId;
  document.getElementById('report-form-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function generateId() {
  const year = new Date().getFullYear();
  const hex  = Math.random().toString(16).slice(2, 8).toUpperCase();
  return `TNR-${year}-${hex}`;
}

function resetForm() {
  document.getElementById('report-form').reset();
  uploadedFiles     = [];
  selectedExperience = null;
  currentStep       = 1;
  renderPreviews();
  document.querySelectorAll('.exp-card').forEach(c => c.classList.remove('selected'));
  clearErrors();

  // Reset report-to-officials
  document.getElementById('report-officials-toggle').checked = false;
  document.getElementById('report-officials-panel').style.display = 'none';
  document.querySelectorAll('.official-check').forEach(c => c.checked = false);

  // Reset feedback checkboxes
  document.querySelectorAll('.fb-check').forEach(cb => {
    cb.checked  = false;
    cb.disabled = false;
    cb.closest('.fb-option').querySelector('.fb-card').classList.remove('selected');
  });
  document.getElementById('fb-hint').textContent = '';

  // Reset dept-specific dropdowns
  document.getElementById('official-desig-select').innerHTML = '<option value="">— Select Designation —</option>';
  document.getElementById('task-type').disabled = true;
  document.getElementById('task-type').innerHTML = '<option value="">— Select department in Step 1 first —</option>';
  document.getElementById('desig-other-group').style.display = 'none';
  document.getElementById('task-other-group').style.display  = 'none';
  document.getElementById('district-select').disabled = true;
  document.getElementById('district-select').innerHTML = '<option value="">— Select District —</option>';
  resetTalukField();
  document.getElementById('state-select').value = '';

  // Reset date fields
  document.getElementById('bribe-asked-date-display').value = '';
  document.getElementById('bribe-asked-date').value         = '';
  document.getElementById('bribe-asked-date-native').value  = '';
  document.getElementById('bribe-asked-time').value         = '';
  document.getElementById('bribe-given-date-display').value = '';
  document.getElementById('bribe-given-date').value         = '';
  document.getElementById('bribe-given-date-native').value  = '';
  document.getElementById('bribe-given-time').value         = '';

  document.getElementById('success-screen').classList.remove('active');
  document.getElementById('form-wrapper').style.display = '';
  document.getElementById('steps-wrap').style.display   = '';
  goToStep(1);
}

// ---- Counter Animation ----

async function animateCounters() {
  const stats = await fetchLiveStats();
  if (stats) {
    const countEl  = document.querySelector('[data-stat="count"]');
    const amountEl = document.querySelector('[data-stat="amount"]');
    const distEl   = document.querySelector('[data-stat="districts"]');
    if (countEl)  countEl.dataset.count  = stats.count         || countEl.dataset.count;
    if (amountEl) amountEl.dataset.count = Math.round(stats.total_amount || 0) || amountEl.dataset.count;
    if (distEl)   distEl.dataset.count   = stats.districts     || distEl.dataset.count;
  }

  const counters  = document.querySelectorAll('[data-count]');
  const observer  = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el       = entry.target;
      const target   = parseInt(el.dataset.count);
      const isAmount = el.dataset.format === 'amount';
      const duration = 1600;
      const start    = performance.now();

      function update(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = Math.floor(eased * target);
        el.textContent = isAmount ? '₹' + formatAmount(current) : current.toLocaleString('en-IN');
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
}

function formatAmount(n) {
  if (n >= 10000000) return (n / 10000000).toFixed(1) + ' Cr';
  if (n >= 100000)   return (n / 100000).toFixed(1) + ' L';
  if (n >= 1000)     return (n / 1000).toFixed(1) + ' K';
  return n.toLocaleString('en-IN');
}
