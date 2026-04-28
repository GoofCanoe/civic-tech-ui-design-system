// Live component playground for the Spectrum/Agency 2026 handoff.
// Renders Agency 2026-styled equivalents of HeroUI components with prop controls.

const { useState, useEffect } = React;

// ---------- Primitive renderers (Agency 2026 styled) ----------

function A26Button({ variant = 'solid', color = 'primary', size = 'md', disabled, children }) {
  const sizeMap = {
    sm: { fs: 12, py: 6, px: 12 },
    md: { fs: 14, py: 10, px: 18 },
    lg: { fs: 15, py: 12, px: 22 }
  }[size];
  const palette = {
    'solid-primary':  { bg: 'var(--c-maple)', fg: '#fff', bd: 'var(--c-maple)', hov: 'var(--c-maple-d)' },
    'solid-default':  { bg: 'var(--c-ink)', fg: 'var(--fg-on-ink)', bd: 'var(--c-ink)', hov: '#000' },
    'solid-success':  { bg: 'var(--c-signal)', fg: '#fff', bd: 'var(--c-signal)', hov: '#154A18' },
    'bordered-primary':{ bg: 'transparent', fg: 'var(--c-maple)', bd: 'var(--c-maple)', hov: 'var(--c-maple-d)' },
    'bordered-default':{ bg: 'transparent', fg: 'var(--fg-1)', bd: 'var(--fg-1)', hov: 'var(--c-mist)' },
    'bordered-success':{ bg: 'transparent', fg: 'var(--c-signal)', bd: 'var(--c-signal)', hov: 'var(--c-signal-l)' },
    'ghost-primary':  { bg: 'transparent', fg: 'var(--c-maple)', bd: 'transparent', hov: 'var(--c-mist)' },
    'ghost-default':  { bg: 'transparent', fg: 'var(--fg-1)', bd: 'transparent', hov: 'var(--c-mist)' },
    'ghost-success':  { bg: 'transparent', fg: 'var(--c-signal)', bd: 'transparent', hov: 'var(--c-signal-l)' }
  }[variant + '-' + color];
  return (
    <button
      disabled={disabled}
      className="a26-btn"
      style={{
        background: disabled ? 'transparent' : palette.bg,
        color: disabled ? 'var(--fg-disabled)' : palette.fg,
        borderColor: disabled ? 'var(--border-1)' : palette.bd,
        fontSize: sizeMap.fs,
        padding: `${sizeMap.py}px ${sizeMap.px}px`,
        '--hov': palette.hov
      }}
    >{children}</button>
  );
}

function A26Input({ label, placeholder, size = 'md', isInvalid, description }) {
  const sizeMap = { sm: 12, md: 14, lg: 16 }[size];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%', maxWidth: 320 }}>
      <label className="eyebrow" style={{ color: isInvalid ? 'var(--c-maple)' : 'var(--fg-2)' }}>{label}</label>
      <input
        placeholder={placeholder}
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: sizeMap,
          padding: '10px 12px',
          background: 'var(--bg-1)',
          border: `1px solid ${isInvalid ? 'var(--c-maple)' : 'var(--border-1)'}`,
          borderRadius: 'var(--radius-sm)',
          color: 'var(--fg-1)',
          outline: 'none',
          transition: 'border-color 150ms var(--ease-civic)'
        }}
        onFocus={(e) => { if (!isInvalid) e.target.style.borderColor = 'var(--fg-1)'; }}
        onBlur={(e) => { if (!isInvalid) e.target.style.borderColor = 'var(--border-1)'; }}
      />
      {description && <span className="caption">{description}</span>}
    </div>
  );
}

function A26Card({ fill = 'mist', padding = 'lg', border = true, children }) {
  const bg = { mist: 'var(--bg-3)', paper: 'var(--bg-1)', ink: 'var(--bg-ink)' }[fill];
  const fg = fill === 'ink' ? 'var(--fg-on-ink)' : 'var(--fg-1)';
  const pad = padding === 'lg' ? 32 : 24;
  return (
    <div style={{
      background: bg, color: fg,
      border: border ? '1px solid var(--border-1)' : 'none',
      borderRadius: 'var(--radius-md)',
      padding: pad,
      width: '100%', maxWidth: 360
    }}>
      {children || (
        <>
          <div className="eyebrow" style={{ color: fill === 'ink' ? 'var(--c-mist-d)' : 'var(--fg-2)', marginBottom: 8 }}>OCT 14 · OTTAWA</div>
          <h4 style={{ margin: 0, marginBottom: 8, color: fg }}>One day. One challenge.</h4>
          <p className="p-sm" style={{ margin: 0, color: fill === 'ink' ? 'var(--c-mist)' : 'var(--fg-2)' }}>
            Eight hours, twelve teams, and a room full of public servants who actually use what you build.
          </p>
        </>
      )}
    </div>
  );
}

function A26Badge({ tone = 'live', children }) {
  const tones = {
    default: { bg: 'var(--bg-3)', fg: 'var(--fg-1)', dot: null },
    live:    { bg: 'var(--bg-1)', fg: 'var(--c-maple)', dot: 'var(--c-maple)', border: 'var(--border-1)' },
    success: { bg: 'var(--c-signal-l)', fg: 'var(--c-signal)', dot: 'var(--c-signal)' },
    maple:   { bg: 'var(--c-maple)', fg: '#fff', dot: null }
  }[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: tones.bg, color: tones.fg,
      fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
      letterSpacing: '0.08em', textTransform: 'uppercase',
      padding: '4px 8px', borderRadius: 'var(--radius-sm)',
      border: tones.border ? `1px solid ${tones.border}` : 'none'
    }}>
      {tones.dot && <span style={{ width: 6, height: 6, borderRadius: 3, background: tones.dot, animation: tone === 'live' ? 'a26-pulse 2s var(--ease-civic) infinite' : 'none' }} />}
      {children}
    </span>
  );
}

function A26Link({ children, external }) {
  return (
    <a href="#" style={{
      color: 'var(--fg-1)',
      borderBottom: '1px solid var(--border-2)',
      paddingBottom: 1,
      textDecoration: 'none',
      display: 'inline-flex', alignItems: 'center', gap: 4,
      transition: 'border-color 150ms var(--ease-civic)'
    }}
    onMouseEnter={(e) => e.currentTarget.style.borderBottomColor = 'var(--fg-1)'}
    onMouseLeave={(e) => e.currentTarget.style.borderBottomColor = 'var(--border-2)'}
    onClick={(e) => e.preventDefault()}
    >
      {children}
      {external && <span style={{ fontSize: '0.85em' }}>↗</span>}
    </a>
  );
}

function A26Tabs({ tabs, active }) {
  const items = (typeof tabs === 'string' ? tabs.split(',') : tabs).map(s => s.trim());
  const [cur, setCur] = useState(active);
  useEffect(() => setCur(active), [active]);
  return (
    <div style={{ borderBottom: '1px solid var(--border-1)', display: 'flex', gap: 24 }}>
      {items.map((t, i) => (
        <button key={t + i} onClick={() => setCur(i)} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          padding: '12px 0',
          marginBottom: -1,
          borderBottom: i === cur ? '2px solid var(--fg-1)' : '2px solid transparent',
          color: i === cur ? 'var(--fg-1)' : 'var(--fg-2)',
          fontFamily: 'var(--font-sans)', fontSize: 14,
          fontWeight: i === cur ? 600 : 500,
          letterSpacing: '-0.005em',
          transition: 'color 150ms var(--ease-civic)'
        }}>{t}</button>
      ))}
    </div>
  );
}

function A26Table({ rows, compact }) {
  const data = Array.from({ length: rows }, (_, i) => ({
    id: `T-${(i + 7).toString().padStart(3, '0')}`,
    team: ['Treasury Track 4', 'Service NB', 'StatCan Lab', 'Privy Council Eng', 'Open Gov YOW', 'Northern Affairs'][i % 6],
    track: ['Spending', 'Service delivery', 'Accountability', 'Internal ops'][i % 4],
    status: ['Building', 'Submitted', 'Reviewing', 'Building'][i % 4]
  }));
  const py = compact ? 8 : 14;
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
      <thead>
        <tr>
          {['ID', 'Team', 'Track', 'Status'].map(h => (
            <th key={h} style={{
              textAlign: 'left', padding: `8px 0`,
              fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              color: 'var(--fg-2)',
              borderBottom: '1px solid var(--border-1)'
            }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((r, i) => (
          <tr key={i}>
            <td style={{ padding: `${py}px 0`, borderTop: i === 0 ? 'none' : '1px solid var(--border-1)', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg-2)' }}>{r.id}</td>
            <td style={{ padding: `${py}px 0`, borderTop: i === 0 ? 'none' : '1px solid var(--border-1)' }}>{r.team}</td>
            <td style={{ padding: `${py}px 0`, borderTop: i === 0 ? 'none' : '1px solid var(--border-1)', color: 'var(--fg-2)' }}>{r.track}</td>
            <td style={{ padding: `${py}px 0`, borderTop: i === 0 ? 'none' : '1px solid var(--border-1)' }}>
              <A26Badge tone={r.status === 'Submitted' ? 'success' : 'live'}>{r.status}</A26Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function A26Modal({ size, open }) {
  const sizeMap = { sm: 360, md: 480, lg: 640, xl: 800 }[size];
  if (!open) return <p className="p-sm" style={{ color: 'var(--fg-3)' }}>Toggle <code>open</code> to render.</p>;
  return (
    <div style={{ position: 'relative', width: '100%', height: 280, background: 'var(--bg-overlay)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: Math.min(sizeMap, 420), background: 'var(--c-paper)',
        border: '1px solid var(--border-1)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-1)',
        padding: 28
      }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>Confirm submission</div>
        <h4 style={{ margin: 0, marginBottom: 8 }}>Submit team entry?</h4>
        <p className="p-sm" style={{ margin: 0, marginBottom: 20, color: 'var(--fg-2)' }}>You can\u2019t edit your demo after this. Judging begins at 16:00 ET.</p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <A26Button variant="ghost" color="default">Cancel</A26Button>
          <A26Button variant="solid" color="primary">Submit</A26Button>
        </div>
      </div>
    </div>
  );
}

function A26Select({ label, options }) {
  const items = (typeof options === 'string' ? options.split(',') : options).map(s => s.trim());
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(items[0]);
  useEffect(() => setSel(items[0]), [options]);
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 320 }}>
      <label className="eyebrow" style={{ color: 'var(--fg-2)', display: 'block', marginBottom: 6 }}>{label}</label>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', textAlign: 'left',
        fontFamily: 'var(--font-sans)', fontSize: 14,
        padding: '10px 12px',
        background: 'var(--bg-1)',
        border: '1px solid var(--border-1)',
        borderRadius: 'var(--radius-sm)',
        color: 'var(--fg-1)',
        cursor: 'pointer',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        {sel}
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)' }}>{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 4,
          background: 'var(--c-paper)',
          border: '1px solid var(--border-1)',
          borderRadius: 'var(--radius-sm)',
          boxShadow: 'var(--shadow-menu)',
          zIndex: 10,
          overflow: 'hidden'
        }}>
          {items.map(it => (
            <div key={it} onClick={() => { setSel(it); setOpen(false); }} style={{
              padding: '10px 12px', cursor: 'pointer',
              fontSize: 14,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: it === sel ? 'var(--bg-2)' : 'transparent'
            }}
            onMouseEnter={(e) => { if (it !== sel) e.currentTarget.style.background = 'var(--bg-2)'; }}
            onMouseLeave={(e) => { if (it !== sel) e.currentTarget.style.background = 'transparent'; }}
            >
              {it}
              {it === sel && <span style={{ color: 'var(--fg-1)' }}>✓</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function A26Toast({ tone, title, description }) {
  const stripeColor = { default: 'transparent', success: 'var(--c-signal)', error: 'var(--c-maple)' }[tone];
  return (
    <div style={{
      width: '100%', maxWidth: 360,
      background: 'var(--c-paper)',
      border: '1px solid var(--border-1)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-menu)',
      padding: '14px 16px 14px 18px',
      borderLeft: tone !== 'default' ? `3px solid ${stripeColor}` : '1px solid var(--border-1)'
    }}>
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{title}</div>
      <div className="p-sm" style={{ margin: 0, color: 'var(--fg-2)' }}>{description}</div>
    </div>
  );
}

function A26Avatar({ initials, size, image }) {
  const px = { sm: 28, md: 40, lg: 56 }[size];
  return (
    <div style={{
      width: px, height: px,
      background: image ? 'var(--c-mist-d)' : 'var(--c-mist)',
      border: '1px solid var(--border-1)',
      borderRadius: 'var(--radius-sm)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-sans)', fontWeight: 600,
      fontSize: px * 0.4,
      color: 'var(--fg-1)',
      backgroundImage: image ? 'repeating-linear-gradient(45deg, transparent 0 6px, rgba(58,68,82,0.08) 6px 7px)' : 'none'
    }}>
      {!image && initials}
    </div>
  );
}

function A26Callout({ tone, children }) {
  const accent = tone === 'warning' ? 'var(--c-maple)' : 'var(--fg-1)';
  return (
    <div style={{
      borderLeft: `2px solid ${accent}`,
      background: 'var(--bg-2)',
      padding: '12px 16px',
      maxWidth: 480
    }}>
      <div className="eyebrow" style={{ color: accent, marginBottom: 4 }}>
        {tone === 'warning' ? 'Warning' : 'Note'}
      </div>
      <div className="p-sm" style={{ margin: 0, color: 'var(--fg-1)' }}>{children}</div>
    </div>
  );
}

// ---------- Component registry ----------

const A26_RENDERERS = {
  button:  (p) => <A26Button {...p} />,
  input:   (p) => <A26Input {...p} />,
  card:    (p) => <A26Card {...p} />,
  badge:   (p) => <A26Badge {...p}>{p.children}</A26Badge>,
  link:    (p) => <A26Link {...p}>{p.children || 'Read the brief'}</A26Link>,
  tabs:    (p) => <A26Tabs {...p} />,
  table:   (p) => <A26Table {...p} />,
  modal:   (p) => <A26Modal {...p} />,
  select:  (p) => <A26Select {...p} />,
  toast:   (p) => <A26Toast {...p} />,
  avatar:  (p) => <A26Avatar {...p} />,
  callout: (p) => <A26Callout {...p}>{p.children}</A26Callout>
};

window.A26_RENDERERS = A26_RENDERERS;
