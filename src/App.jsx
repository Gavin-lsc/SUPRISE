import { useMemo, useState } from 'react';
import InputPage from './pages/InputPage';
import BlessingPage from './pages/BlessingPage';
import ParseOverlay from './components/ParseOverlay';
import Toast from './components/Toast';
import { resolveBlessing } from './data/nameMapping';
import { useDeviceProfile } from './hooks/useDeviceProfile';
import { useAmbientAudio } from './hooks/useAmbientAudio';

export default function App() {
  const profile = useDeviceProfile();
  const [name, setName] = useState('');
  const [stage, setStage] = useState('input');
  const [toast, setToast] = useState('');
  const [result, setResult] = useState(() => resolveBlessing(''));

  useAmbientAudio(stage === 'blessing');

  const easingClass = useMemo(() => (stage === 'blessing' ? 'to-blessing' : 'to-input'), [stage]);

  const clearToastLater = () => {
    setTimeout(() => setToast(''), 1800);
  };

  const handleConfirm = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setToast('请输入姓名');
      clearToastLater();
      return;
    }

    setStage('parsing');
    const resolved = resolveBlessing(trimmed);
    setTimeout(() => {
      setResult(resolved);
      setStage('blessing');
    }, 2000);
  };

  return (
    <main className={`app-shell ${easingClass}`}>
      {(stage === 'input' || stage === 'parsing') && (
        <InputPage name={name} onNameChange={setName} onConfirm={handleConfirm} />
      )}
      {stage === 'blessing' && (
        <BlessingPage
          blessing={result.blessing}
          blessingTheme={result.blessingTheme}
          profile={profile}
          theme={result.theme}
          onExit={() => {
            setStage('input');
            setName('');
          }}
        />
      )}
      <ParseOverlay active={stage === 'parsing'} />
      <Toast message={toast} />
    </main>
  );
}
