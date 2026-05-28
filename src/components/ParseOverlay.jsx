export default function ParseOverlay({ active }) {
  return (
    <div className={`parse-overlay ${active ? 'active' : ''}`} aria-hidden={!active}>
      <div className="parse-depth-field">
        <span />
        <span />
        <span />
      </div>
      <p className="parse-text" data-text="正在解析名字...">
        正在解析名字...
      </p>
    </div>
  );
}
