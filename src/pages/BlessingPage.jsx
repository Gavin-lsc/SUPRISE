import ParticleBlessingScene from '../components/ParticleBlessingScene';

export default function BlessingPage({ blessing, blessingTheme, onExit, profile }) {
  return (
    <section className="page page-blessing active">
      <button type="button" className="exit-btn" onClick={onExit}>
        {'退出'}
      </button>
      <div
        className="blessing-bg-deep"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          background: `radial-gradient(ellipse 90% 70% at 50% 50%, ${blessingTheme.bgCenter} 0%, ${blessingTheme.bgEdge} 75%, #000000 100%)`
        }}
      />
      <div
        className="blessing-bg-glow"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          background: `radial-gradient(ellipse 50% 35% at 50% 50%, ${blessingTheme.core}22 0%, transparent 70%)`,
          animation: 'breathe 12s ease-in-out infinite'
        }}
      />
      <div className="scene-wrap" style={{ zIndex: 1 }}>
        <ParticleBlessingScene
          blessing={blessing}
          blessingTheme={blessingTheme}
          profile={profile}
        />
      </div>
    </section>
  );
}
