export default function InputPage({ name, onNameChange, onConfirm }) {
  return (
    <section className="page page-enter active">
      <div className="bg-aurora" />
      <div className="card">
        <h1 className="title">SUPRISE 祝福舱</h1>
        <p className="subtitle">输入姓名，开启你的宇宙仪式感祝福。</p>
        <input
          className="name-input"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="请输入姓名"
          maxLength={16}
        />
        <button type="button" className="confirm-btn" onClick={onConfirm}>
          确认
        </button>
      </div>
    </section>
  );
}
