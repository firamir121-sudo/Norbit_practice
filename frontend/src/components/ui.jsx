export function Skeleton({ lines = 3 }) {
  return (
    <div>
      {Array.from({ length: lines }).map((_, idx) => <div key={idx} className="skeleton"></div>)}
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="card empty" role="status" aria-live="polite">
      <h4>{title}</h4>
      <p className="muted">{description}</p>
      {action ? <div className="flex" style={{ marginTop: 8 }}>{action}</div> : null}
    </div>
  );
}

export function ErrorNote({ message }) {
  if (!message) return null;
  return <div className="error-note" role="alert">{message}</div>;
}

export function SectionHeader({ title, subtitle, children }) {
  return (
    <div className="section-title">
      <div className="stack">
        <h2>{title}</h2>
        {subtitle ? <p className="subtitle">{subtitle}</p> : null}
      </div>
      <div className="flex">{children}</div>
    </div>
  );
}

export function StatusDot({ status }) {
  const palette = {
    pending: '#f7c266',
    paid: '#7cf29b',
    preparing: '#66c2ff',
    delivered: '#7cf29b',
    canceled: '#ff7b7b',
    confirmed: '#7cf29b',
    inactive: '#ff7b7b',
    active: '#7cf29b',
    default: '#c3cbd5',
  };
  const color = palette[status] || palette.default;
  return <span className="status-dot" style={{ backgroundColor: color }} aria-hidden="true"></span>;
}
