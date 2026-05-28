export default function InputPage({ name, onNameChange, onConfirm }) {
  const zodiac = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

  return (
    <section className="page page-enter active">
      <div className="bg-aurora" />
      <div className="gear-layer">
        <div className="fate-wheel" aria-hidden="true">
          <div className="wheel-core" />
          <div className="wheel-orbit orbit-a" />
          <div className="wheel-orbit orbit-b" />
          {zodiac.map((sign, index) => (
            <span className="zodiac-sign" key={sign} style={{ '--angle': `${index * 30}deg` }}>
              {sign}
            </span>
          ))}
        </div>
      </div>
      <div className="card minimal">
        <div className="input-shell">
          <input
            className="name-input"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="请输入姓名"
            maxLength={16}
          />
        </div>
        <button type="button" className="confirm-btn" onClick={onConfirm}>
          确认
        </button>
      </div>
    </section>
  );
}
