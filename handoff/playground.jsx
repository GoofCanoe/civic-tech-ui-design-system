// Playground card: prop controls + live preview + code snippets per component.

const { useState: usePgState } = React;

function PropControl({ prop, value, onChange }) {
  const label = (
    <label style={{
      fontFamily: 'var(--font-mono)', fontSize: 11,
      letterSpacing: '0.04em', color: 'var(--fg-2)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      marginBottom: 4
    }}>
      <span>{prop.name}</span>
      <span style={{ color: 'var(--fg-3)', fontSize: 10 }}>{prop.type}</span>
    </label>
  );
  if (prop.type === 'enum') {
    return (
      <div>
        {label}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {prop.options.map(opt => (
            <button key={opt} onClick={() => onChange(opt)} style={{
              fontFamily: 'var(--font-mono)', fontSize: 11,
              padding: '4px 8px',
              background: value === opt ? 'var(--c-ink)' : 'transparent',
              color: value === opt ? 'var(--fg-on-ink)' : 'var(--fg-1)',
              border: '1px solid ' + (value === opt ? 'var(--c-ink)' : 'var(--border-1)'),
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer'
            }}>{opt}</button>
          ))}
        </div>
      </div>
    );
  }
  if (prop.type === 'bool') {
    return (
      <div>
        {label}
        <button onClick={() => onChange(!value)} style={{
          width: 36, height: 20, padding: 2,
          background: value ? 'var(--c-ink)' : 'var(--bg-3)',
          border: '1px solid var(--border-1)',
          borderRadius: 999, cursor: 'pointer',
          display: 'flex', alignItems: 'center',
          justifyContent: value ? 'flex-end' : 'flex-start'
        }}>
          <span style={{ width: 14, height: 14, background: value ? 'var(--c-paper)' : 'var(--fg-2)', borderRadius: 999 }} />
        </button>
      </div>
    );
  }
  if (prop.type === 'number') {
    return (
      <div>
        {label}
        <input type="number" value={value} onChange={(e) => onChange(parseInt(e.target.value, 10) || 0)} style={{
          width: '100%', fontFamily: 'var(--font-mono)', fontSize: 13,
          padding: '6px 8px', background: 'var(--bg-1)',
          border: '1px solid var(--border-1)', borderRadius: 'var(--radius-sm)',
          color: 'var(--fg-1)', outline: 'none'
        }} />
      </div>
    );
  }
  // text or list
  return (
    <div>
      {label}
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} style={{
        width: '100%', fontFamily: 'var(--font-sans)', fontSize: 13,
        padding: '6px 8px', background: 'var(--bg-1)',
        border: '1px solid var(--border-1)', borderRadius: 'var(--radius-sm)',
        color: 'var(--fg-1)', outline: 'none'
      }} />
    </div>
  );
}

function CodeBlock({ children, lang }) {
  const [copied, setCopied] = usePgState(false);
  const copy = () => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 8, left: 12,
        fontFamily: 'var(--font-mono)', fontSize: 10,
        letterSpacing: '0.08em', textTransform: 'uppercase',
        color: 'var(--fg-3)'
      }}>{lang}</div>
      <button onClick={copy} style={{
        position: 'absolute', top: 6, right: 8,
        fontFamily: 'var(--font-mono)', fontSize: 10,
        letterSpacing: '0.08em', textTransform: 'uppercase',
        padding: '4px 8px',
        background: copied ? 'var(--c-signal-l)' : 'transparent',
        color: copied ? 'var(--c-signal)' : 'var(--fg-2)',
        border: '1px solid ' + (copied ? 'var(--c-signal)' : 'var(--border-1)'),
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer'
      }}>{copied ? 'Copied' : 'Copy'}</button>
      <pre style={{
        margin: 0,
        padding: '32px 14px 14px',
        background: 'var(--c-ink)', color: 'var(--c-mist)',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'var(--font-mono)', fontSize: 12,
        lineHeight: 1.55,
        overflowX: 'auto',
        whiteSpace: 'pre-wrap', wordBreak: 'break-word'
      }}><code>{children}</code></pre>
    </div>
  );
}

function ComponentCard({ spec }) {
  const initialProps = Object.fromEntries(spec.props.map(p => [p.name, p.default]));
  const [props, setProps] = usePgState(initialProps);
  const set = (k, v) => setProps(p => ({ ...p, [k]: v }));
  const Render = window.A26_RENDERERS[spec.id];

  return (
    <article id={`cmp-${spec.id}`} style={{
      border: '1px solid var(--border-1)',
      background: 'var(--c-paper)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
      minHeight: 360
    }}>
      {/* Preview pane */}
      <div style={{
        background: 'var(--bg-2)',
        borderRight: '1px solid var(--border-1)',
        display: 'flex', flexDirection: 'column'
      }}>
        <header style={{
          padding: '14px 20px',
          borderBottom: '1px solid var(--border-1)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'
        }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--fg-2)' }}>{spec.figma}</div>
            <h3 style={{ margin: '2px 0 0' }}>{spec.name}</h3>
          </div>
          <span className="mono-tag" style={{ color: 'var(--fg-3)' }}>#{spec.id}</span>
        </header>
        <div style={{
          flex: 1, padding: 32,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background:
            'repeating-linear-gradient(0deg, transparent 0 39px, rgba(58,68,82,0.05) 39px 40px),' +
            'repeating-linear-gradient(90deg, transparent 0 39px, rgba(58,68,82,0.05) 39px 40px),' +
            'var(--bg-2)'
        }}>
          {Render ? Render(props) : <span className="caption">no renderer</span>}
        </div>
        <div style={{
          padding: '12px 20px',
          borderTop: '1px solid var(--border-1)',
          background: 'var(--c-paper)'
        }}>
          <div className="eyebrow" style={{ color: 'var(--fg-3)', marginBottom: 6 }}>States</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {spec.states.map((s, i) => (
              <span key={i} style={{
                fontFamily: 'var(--font-mono)', fontSize: 10,
                letterSpacing: '0.04em',
                padding: '2px 6px',
                color: 'var(--fg-2)',
                background: 'var(--bg-2)',
                border: '1px solid var(--border-1)',
                borderRadius: 'var(--radius-sm)'
              }}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Controls + code pane */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-1)' }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>Props</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {spec.props.map(p => (
              <PropControl key={p.name} prop={p} value={props[p.name]} onChange={(v) => set(p.name, v)} />
            ))}
          </div>
        </div>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-1)' }}>
          <CodeBlock lang="HeroUI">{spec.heroui}</CodeBlock>
        </div>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-1)' }}>
          <CodeBlock lang="Tailwind">{spec.tailwind}</CodeBlock>
        </div>
        <div style={{ padding: '14px 20px', flex: 1 }}>
          <div className="eyebrow" style={{ marginBottom: 6, color: 'var(--fg-3)' }}>Notes</div>
          <p className="p-sm" style={{ margin: 0 }}>{spec.notes}</p>
        </div>
      </div>
    </article>
  );
}

window.ComponentCard = ComponentCard;
window.CodeBlock = CodeBlock;
