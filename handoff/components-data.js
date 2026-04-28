// Agency 2026 → HeroUI/Tailwind component mapping
// Each entry powers a card in the live playground.

window.A26_COMPONENTS = [
  {
    id: 'button',
    name: 'Button',
    figma: 'Button / Primary, Secondary, Ghost',
    heroui: '<Button variant="solid" color="primary" radius="sm" size="md" />',
    tailwind: 'bg-maple text-white px-[18px] py-[10px] rounded-sm hover:bg-maple-d',
    notes: 'Buttons are nearly square (radius-sm = 2px). Maple is reserved for primary CTAs only — one per surface.',
    props: [
      { name: 'variant', type: 'enum', options: ['solid', 'bordered', 'ghost'], default: 'solid' },
      { name: 'color', type: 'enum', options: ['primary', 'default', 'success'], default: 'primary' },
      { name: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'disabled', type: 'bool', default: false },
      { name: 'children', type: 'text', default: 'Register now' }
    ],
    states: ['default', 'hover (-6% lightness)', 'pressed (translateY 1px)', 'focused (1.5px maple ring, 2px offset)', 'disabled (B6B0A4)']
  },
  {
    id: 'input',
    name: 'Input',
    figma: 'Input / Text, with label',
    heroui: '<Input label="Department" radius="sm" variant="bordered" />',
    tailwind: 'border border-border-1 rounded-sm px-3 py-2 focus:border-strong',
    notes: 'Bordered variant only. Filled variants conflict with Paper background. Labels float above, never inside.',
    props: [
      { name: 'label', type: 'text', default: 'Department' },
      { name: 'placeholder', type: 'text', default: 'e.g. Treasury Board' },
      { name: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'isInvalid', type: 'bool', default: false },
      { name: 'description', type: 'text', default: '' }
    ],
    states: ['default', 'hover (border-2)', 'focus (ink border, no ring)', 'invalid (maple border)', 'disabled']
  },
  {
    id: 'card',
    name: 'Card',
    figma: 'Card / Default, Elevated',
    heroui: '<Card radius="md" shadow="none" className="border border-border-1" />',
    tailwind: 'rounded-[4px] border border-border-1 bg-mist p-6',
    notes: 'No shadow by default. Mist fill for elevated, Paper for inline. 24–32px internal padding.',
    props: [
      { name: 'fill', type: 'enum', options: ['mist', 'paper', 'ink'], default: 'mist' },
      { name: 'padding', type: 'enum', options: ['md', 'lg'], default: 'lg' },
      { name: 'border', type: 'bool', default: true }
    ],
    states: ['default', 'hover (border darkens to slate)', 'no scale, no shadow change']
  },
  {
    id: 'badge',
    name: 'Badge / Pill',
    figma: 'Badge / Default, Live, Success',
    heroui: '<Chip size="sm" variant="flat" color="default" />',
    tailwind: 'inline-flex items-center gap-1.5 px-2 py-1 rounded-sm text-xs font-mono uppercase tracking-wider',
    notes: 'JetBrains Mono, ALL CAPS, +0.08em tracking. Status pills only — not for counts.',
    props: [
      { name: 'tone', type: 'enum', options: ['default', 'live', 'success', 'maple'], default: 'live' },
      { name: 'children', type: 'text', default: 'Live' }
    ],
    states: ['default', 'live (maple dot, pulse)', 'success (signal green)']
  },
  {
    id: 'link',
    name: 'Link',
    figma: 'Link / Inline, External',
    heroui: '<Link href="..." underline="always" />',
    tailwind: 'border-b border-border-2 hover:border-fg-1 transition-colors',
    notes: 'Underline as bottom border (1px), darkens on hover. Never changes color. External links get an arrow icon.',
    props: [
      { name: 'children', type: 'text', default: 'Read the brief' },
      { name: 'external', type: 'bool', default: false }
    ],
    states: ['default (subtle underline)', 'hover (underline darkens to ink)', 'visited (no change)']
  },
  {
    id: 'tabs',
    name: 'Tabs',
    figma: 'Tabs / Underline',
    heroui: '<Tabs variant="underlined" radius="sm" />',
    tailwind: 'border-b border-border-1, active tab has -mb-px border-b-2 border-fg-1',
    notes: 'Underline variant only. Active tab uses a 2px Ink underline that overlays the 1px hairline.',
    props: [
      { name: 'tabs', type: 'list', default: 'Overview,Agenda,Speakers,Tracks' },
      { name: 'active', type: 'number', default: 0 }
    ],
    states: ['default', 'hover (fg-1)', 'active (ink + underline)']
  },
  {
    id: 'table',
    name: 'Table',
    figma: 'Table / Data',
    heroui: '<Table removeWrapper aria-label="..." />',
    tailwind: 'w-full border-collapse, th text-fg-2 mono uppercase 12px tracking-wider, td border-t border-border-1 py-3',
    notes: 'Headers in JetBrains Mono uppercase. Row separators only — no zebra striping. No vertical rules.',
    props: [
      { name: 'rows', type: 'number', default: 4 },
      { name: 'compact', type: 'bool', default: false }
    ],
    states: ['default', 'row hover (bg-2)', 'sortable header (cursor + arrow)']
  },
  {
    id: 'modal',
    name: 'Modal',
    figma: 'Modal / Default',
    heroui: '<Modal radius="lg" backdrop="opaque" placement="center" />',
    tailwind: 'rounded-lg bg-paper border border-border-1 shadow-1, backdrop bg-overlay',
    notes: 'Radius-lg (8px) — the only place radius goes that high. Backdrop is rgba(14,17,22,0.55) — flat, no blur.',
    props: [
      { name: 'size', type: 'enum', options: ['sm', 'md', 'lg', 'xl'], default: 'md' },
      { name: 'open', type: 'bool', default: false }
    ],
    states: ['closed', 'opening (250ms)', 'open', 'closing']
  },
  {
    id: 'select',
    name: 'Select',
    figma: 'Select / Default',
    heroui: '<Select variant="bordered" radius="sm" />',
    tailwind: 'border border-border-1 rounded-sm px-3 py-2',
    notes: 'Trigger matches Input. Menu uses shadow-menu. Selected item gets an Ink check, not a fill.',
    props: [
      { name: 'label', type: 'text', default: 'Track' },
      { name: 'options', type: 'list', default: 'Spending analysis,Service delivery,Accountability,Internal ops' }
    ],
    states: ['closed', 'open (menu shadow)', 'item hover (bg-2)', 'item selected (check)']
  },
  {
    id: 'toast',
    name: 'Toast',
    figma: 'Toast / Default, Success, Error',
    heroui: '<Toast variant="flat" />',
    tailwind: 'rounded-md border border-border-1 bg-paper shadow-menu px-4 py-3',
    notes: 'No icons by default. Optional 8px maple/signal stripe on the left edge for tone. Auto-dismiss 6000ms.',
    props: [
      { name: 'tone', type: 'enum', options: ['default', 'success', 'error'], default: 'default' },
      { name: 'title', type: 'text', default: 'Submission received' },
      { name: 'description', type: 'text', default: 'Your team\u2019s entry is queued for judging.' }
    ],
    states: ['entering (slide+fade 250ms)', 'visible', 'leaving (fade 250ms)']
  },
  {
    id: 'avatar',
    name: 'Avatar',
    figma: 'Avatar / Default',
    heroui: '<Avatar radius="sm" />',
    tailwind: 'w-10 h-10 rounded-sm bg-mist border border-border-1 flex items-center justify-center',
    notes: 'Square-ish (radius-sm). Initials in Inter semibold. No ring on focus — the parent row gets the ring instead.',
    props: [
      { name: 'initials', type: 'text', default: 'EM' },
      { name: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'image', type: 'bool', default: false }
    ],
    states: ['default', 'image fallback', 'group (overlap -8px)']
  },
  {
    id: 'callout',
    name: 'Callout',
    figma: 'Callout / Note, Warning',
    heroui: 'Custom (no direct HeroUI equivalent — composed from Card + Icon)',
    tailwind: 'border-l-2 border-fg-1 bg-bg-2 px-4 py-3 mono-eyebrow',
    notes: 'Used for editorial notes inside long content. Left border is Ink (or Maple for warnings). Never use icons here.',
    props: [
      { name: 'tone', type: 'enum', options: ['note', 'warning'], default: 'note' },
      { name: 'children', type: 'text', default: 'Demos must be honest about what they don\u2019t do yet.' }
    ],
    states: ['default']
  }
];
