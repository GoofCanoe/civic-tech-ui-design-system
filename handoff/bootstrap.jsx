// Wire up: populate token tables, mount component cards, asset gallery, tweaks panel.

const { useEffect, useState } = React;

// ---------- Token data (mirrors tokens.json) ----------

const COLORS_BRAND = [
  ['ink',      '#0E1116', 'Primary fg. Near-black, cool undertone.'],
  ['paper',    '#F4F1EA', 'Primary bg. Warm off-white. Never pure white.'],
  ['maple',    '#C8102E', 'Canadian flag red. Primary CTAs only.'],
  ['maple-d',  '#A60E27', 'Maple, hover/pressed.'],
  ['slate',    '#3A4452', 'Secondary fg, rule lines.'],
  ['mist',     '#E5E0D5', 'Card fill, dividers.'],
  ['signal',   '#1B5E20', 'Rare success / active.'],
  ['signal-l', '#E3EFE4', 'Signal tint.']
];
const COLORS_FG = [
  ['fg-1', '#0E1116', 'Primary text'],
  ['fg-2', '#3A4452', 'Secondary'],
  ['fg-3', '#6A7282', 'Tertiary, captions'],
  ['fg-disabled', '#B6B0A4', 'Disabled'],
  ['fg-on-ink', '#F4F1EA', 'On ink bg'],
  ['fg-on-maple', '#FFFFFF', 'On maple bg']
];
const COLORS_BG = [
  ['bg-1', '#F4F1EA', 'Page'],
  ['bg-2', '#ECE7DC', 'Subtle elevated'],
  ['bg-3', '#E5E0D5', 'Card / mist'],
  ['bg-ink', '#0E1116', 'Inverted'],
  ['bg-overlay', 'rgba(14,17,22,0.55)', 'Modal backdrop']
];
const COLORS_BORDER = [
  ['border-1', 'rgba(58,68,82,0.18)', 'Default hairline'],
  ['border-2', 'rgba(58,68,82,0.32)', 'Hover / emphasized'],
  ['border-strong', '#0E1116', 'Strong'],
  ['border-focus', '#C8102E', 'Focus ring']
];
const SPACING = [
  ['s-1', '4px'], ['s-2', '8px'], ['s-3', '12px'], ['s-4', '16px'],
  ['s-5', '24px'], ['s-6', '32px'], ['s-7', '48px'],
  ['s-8', '64px'], ['s-9', '96px'], ['s-10', '128px']
];
const TYPE_SCALE = [
  { name: 'eyebrow', meta: 'Mono · 12 / 1.4 · +0.12em · UPPER', sample: 'OCT 14 · OTTAWA', cls: 'eyebrow' },
  { name: 'caption', meta: 'Sans · 12 / 1.4 · regular', sample: 'Photo: Library of Parliament, 2024.', cls: 'caption' },
  { name: 'p-sm',    meta: 'Sans · 14 / 1.5', sample: 'Demos must be honest about what they don\u2019t do yet.', cls: 'p-sm' },
  { name: 'p',       meta: 'Sans · 16 / 1.6', sample: 'One day. One challenge. Ottawa, October 14.', cls: 'p' },
  { name: 'p-lg',    meta: 'Sans · 20 / 1.55', sample: 'Agentic systems, applied to the work of government.', cls: 'p-lg' },
  { name: 'h4',      meta: 'Sans · 18 / 1.3 · 600', sample: 'Speakers and judges', cls: 'h4' },
  { name: 'h3',      meta: 'Sans · 24 / 1.2 · 600', sample: 'A room full of public servants', cls: 'h3' },
  { name: 'h2',      meta: 'Sans · 40 / 1.1 · 700', sample: 'Bring your laptop and your conscience.', cls: 'h2' },
  { name: 'h1',      meta: 'Sans · 72 / 1.02 · 700 · -0.025em', sample: 'You can\u2019t stop me.', cls: 'h1' }
];
const RADII = [
  ['radius-sm', '2px', 'Buttons, pills, inputs'],
  ['radius-md', '4px', 'Cards'],
  ['radius-lg', '8px', 'Modals — hard cap']
];
const SHADOWS = [
  ['shadow-1',    'Floating UI', '0 1px 2px / 0 4px 12px @ 6%'],
  ['shadow-menu', 'Dropdowns',   '0 2px 4px / 0 12px 24px @ 10%']
];
const MOTION = [
  ['dur-fast', '150ms',  'Hover'],
  ['dur-base', '250ms',  'State change'],
  ['dur-slow', '400ms',  'Page-level'],
  ['ease-civic', 'cubic-bezier(.2,.8,.2,1)', 'Custom — quick start, gentle settle']
];
const Z_BP = [
  ['z-base',    '0',      'index'],
  ['z-raised',  '10',     'index'],
  ['z-sticky',  '100',    'header'],
  ['z-overlay', '1000',   'index'],
  ['z-modal',   '1100',   'index'],
  ['z-popover', '1200',   'index'],
  ['z-toast',   '1300',   'index'],
  ['bp-sm',     '640px',  ''],
  ['bp-md',     '768px',  ''],
  ['bp-lg',     '1024px', ''],
  ['bp-xl',     '1200px', 'marketing'],
  ['bp-2xl',    '1440px', 'fusion']
];

// ---------- Render token tables (vanilla DOM) ----------

function colorRow([name, val, desc]) {
  return `<tr>
    <td><span class="swatch" style="background:${val};"></span></td>
    <td class="name">--c-${name.startsWith('c-') ? name.slice(2) : name}</td>
    <td class="val">${val}</td>
    <td style="color: var(--fg-2); font-size: 12px;">${desc}</td>
  </tr>`;
}

function fillTable(id, rows, headers) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = `<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>` +
    `<tbody>${rows.map(r => colorRow(r)).join('')}</tbody>`;
}

function fillSimpleTable(id, headers, rows) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = `<thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>` +
    `<tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i === 0 ? 'name' : (i === 1 ? 'val' : '')}" style="${i > 1 ? 'color: var(--fg-2); font-size:12px;' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
}

function paintTokens() {
  fillTable('color-brand',  COLORS_BRAND,  ['', 'Token', 'Value', 'Use']);
  fillTable('color-fg',     COLORS_FG,     ['', 'Token', 'Value', 'Use']);
  fillTable('color-bg',     COLORS_BG,     ['', 'Token', 'Value', 'Use']);
  fillTable('color-border', COLORS_BORDER, ['', 'Token', 'Value', 'Use']);

  // Spacing
  const sp = document.getElementById('spacing-list');
  if (sp) {
    sp.innerHTML = SPACING.map(([name, val]) => `
      <div class="spacing-row">
        <span class="name" style="font-family: var(--font-mono); font-size: 12px;">--${name}</span>
        <span class="val" style="font-family: var(--font-mono); font-size: 12px; color: var(--fg-2);">${val}</span>
        <div class="spacing-bar" style="width: ${val};"></div>
      </div>`).join('');
  }

  // Type
  const ts = document.getElementById('type-specimens');
  if (ts) {
    ts.innerHTML = TYPE_SCALE.map(t => `
      <div class="type-spec">
        <div class="meta">
          <span class="name">${t.name}</span>
          ${t.meta}
        </div>
        <div class="sample"><span class="${t.cls}" style="display: inline-block;">${t.sample}</span></div>
      </div>`).join('');
  }

  // Radius
  const rd = document.getElementById('radius-list');
  if (rd) {
    rd.innerHTML = RADII.map(([name, val, desc]) => `
      <div class="radius-row">
        <div class="radius-box" style="border-radius: ${val};"></div>
        <div style="flex: 1;">
          <div class="name" style="font-family: var(--font-mono); font-size: 12px;">--${name}</div>
          <div style="font-family: var(--font-mono); font-size: 11px; color: var(--fg-2);">${val}</div>
        </div>
        <div style="color: var(--fg-2); font-size: 13px;">${desc}</div>
      </div>`).join('');
  }

  fillSimpleTable('shadow-list', ['Token', 'Use', 'Spec'], SHADOWS.map(([n, u, s]) => [`--${n}`, u, s]));
  fillSimpleTable('motion-list', ['Token', 'Value', 'Use'], MOTION.map(([n, v, u]) => [`--${n}`, v, u]));
  fillSimpleTable('z-bp-list',   ['Token', 'Value', 'Note'], Z_BP.map(([n, v, u]) => [`--${n}`, v, u]));
}

// ---------- Asset gallery ----------

const ASSETS = [
  { name: 'logo.svg', file: '../assets/logo.svg' },
  { name: 'logo-mono.svg', file: '../assets/logo-mono.svg' },
  { name: 'wordmark.svg', file: '../assets/wordmark.svg' },
  { name: 'flag.svg', file: '../assets/flag.svg' },
  { name: 'network-bg.svg', file: '../assets/network-bg.svg' },
  { name: 'ottawa-dot.svg', file: '../assets/ottawa-dot.svg' }
];

function paintAssets() {
  const grid = document.getElementById('asset-grid');
  if (!grid) return;
  grid.innerHTML = ASSETS.map(a => `
    <a class="asset" href="${a.file}" target="_blank" download>
      <span class="dl">SVG</span>
      <div class="preview"><img src="${a.file}" alt="${a.name}"></div>
      <div class="name">${a.name}</div>
    </a>`).join('');
}

// ---------- Sidebar component nav ----------

function paintCmpNav() {
  const nav = document.getElementById('cmp-nav');
  if (!nav || !window.A26_COMPONENTS) return;
  nav.innerHTML = window.A26_COMPONENTS.map((c, i) => `
    <li><a href="#cmp-${c.id}"><span>${c.name}</span><span class="ix">${String(i + 1).padStart(2, '0')}</span></a></li>
  `).join('');
}

// ---------- Mount component cards ----------

function ComponentsRoot() {
  return (
    <>
      {window.A26_COMPONENTS.map(spec => (
        <window.ComponentCard key={spec.id} spec={spec} />
      ))}
    </>
  );
}

// ---------- Tweaks panel ----------

function TweaksApp() {
  const [tweaks, setTweak] = window.useTweaks(window.A26_TWEAKS_DEFAULTS);

  useEffect(() => {
    const root = document.documentElement;
    // Accent
    root.style.setProperty('--c-maple', tweaks.accent);
    // Density
    document.body.style.setProperty('--density-pad', tweaks.density === 'compact' ? '40px 48px 96px' : '56px 64px 120px');
    document.querySelector('main').style.padding = tweaks.density === 'compact' ? '40px 48px 96px' : '56px 64px 120px';
    // Theme
    if (tweaks.theme === 'dark') {
      root.style.setProperty('--bg-1', '#0E1116');
      root.style.setProperty('--bg-2', '#171B22');
      root.style.setProperty('--bg-3', '#1F242C');
      root.style.setProperty('--fg-1', '#F4F1EA');
      root.style.setProperty('--fg-2', '#B6B0A4');
      root.style.setProperty('--fg-3', '#8A8478');
      root.style.setProperty('--c-paper', '#0E1116');
      root.style.setProperty('--c-mist', '#1F242C');
      root.style.setProperty('--border-1', 'rgba(244,241,234,0.10)');
    } else {
      root.style.setProperty('--bg-1', '#F4F1EA');
      root.style.setProperty('--bg-2', '#ECE7DC');
      root.style.setProperty('--bg-3', '#E5E0D5');
      root.style.setProperty('--fg-1', '#0E1116');
      root.style.setProperty('--fg-2', '#3A4452');
      root.style.setProperty('--fg-3', '#6A7282');
      root.style.setProperty('--c-paper', '#F4F1EA');
      root.style.setProperty('--c-mist', '#E5E0D5');
      root.style.setProperty('--border-1', 'rgba(58,68,82,0.18)');
    }
    // Font
    root.style.setProperty('--font-sans',
      tweaks.fontSans === 'Inter' ? "'Inter', sans-serif" :
      tweaks.fontSans === 'IBM Plex Sans' ? "'IBM Plex Sans', sans-serif" :
      tweaks.fontSans === 'Helvetica' ? "Helvetica, Arial, sans-serif" :
      "'Inter', sans-serif"
    );
  }, [tweaks]);

  // Inject IBM Plex if needed
  useEffect(() => {
    if (tweaks.fontSans === 'IBM Plex Sans' && !document.getElementById('ibm-plex')) {
      const l = document.createElement('link');
      l.id = 'ibm-plex';
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(l);
    }
  }, [tweaks.fontSans]);

  const T = window.TweaksPanel;
  const Section = window.TweakSection;
  const Radio = window.TweakRadio;
  const Color = window.TweakColor;
  const Select = window.TweakSelect;

  return (
    <T title="Tweaks">
      <Section label="Theme">
        <Radio label="Mode" value={tweaks.theme} options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} onChange={(v) => setTweak('theme', v)} />
      </Section>
      <Section label="Accent">
        <Color label="Primary CTA" value={tweaks.accent} onChange={(v) => setTweak('accent', v)} />
        <div style={{ display: 'flex', gap: 6, marginTop: 8, paddingLeft: 12 }}>
          {[
            { c: '#C8102E', label: 'Maple' },
            { c: '#0E1116', label: 'Ink' },
            { c: '#1B5E20', label: 'Signal' },
            { c: '#7B2CBF', label: 'Civic violet' }
          ].map(p => (
            <button key={p.c} onClick={() => setTweak('accent', p.c)} title={p.label} style={{
              width: 22, height: 22, background: p.c,
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 4, cursor: 'pointer', padding: 0
            }} />
          ))}
        </div>
      </Section>
      <Section label="Density">
        <Radio label="Page padding" value={tweaks.density} options={[{ value: 'comfortable', label: 'Comfy' }, { value: 'compact', label: 'Compact' }]} onChange={(v) => setTweak('density', v)} />
      </Section>
      <Section label="Type">
        <Select label="Sans family" value={tweaks.fontSans} options={[
          { value: 'Inter', label: 'Inter (default)' },
          { value: 'IBM Plex Sans', label: 'IBM Plex Sans' },
          { value: 'Helvetica', label: 'Helvetica' }
        ]} onChange={(v) => setTweak('fontSans', v)} />
      </Section>
    </T>
  );
}

// ---------- Boot ----------

function boot() {
  paintTokens();
  paintAssets();
  paintCmpNav();

  const root = document.getElementById('components-root');
  if (root) ReactDOM.createRoot(root).render(<ComponentsRoot />);

  const tweaksMount = document.createElement('div');
  document.body.appendChild(tweaksMount);
  ReactDOM.createRoot(tweaksMount).render(<TweaksApp />);

  // Sidebar active section tracking
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.sb-list a[href^="#"]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  sections.forEach(s => observer.observe(s));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
