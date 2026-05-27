import ParticleBlessingScene from '../components/ParticleBlessingScene';

export default function BlessingPage({ blessing, onExit, isEasterEgg, profile }) {
  return (
    <section className="page page-blessing active">
      <button type="button" className="exit-btn" onClick={onExit}>
        退出
      </button>
      <div className={`scene-wrap ${isEasterEgg ? 'easter' : ''}`}>
        <ParticleBlessingScene blessing={blessing} isEasterEgg={isEasterEgg} profile={profile} />
      </div>
    </section>
  );
}
