export function Toast({ toast, onClose }) {
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="assertive">
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{toast.title}</div>
      <div>{toast.message}</div>
      <button className="secondary" style={{ marginTop: 8 }} onClick={onClose}>OK</button>
    </div>
  );
}
