export default function ParseOverlay({ active }) {
  return (
    <div className={`parse-overlay ${active ? 'active' : ''}`} aria-hidden={!active}>
      <div className="scan-ring" />
      <p className="parse-text">正在解析名字...</p>
    </div>
  );
}
