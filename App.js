// Uygulamanın giriş bileşeni.
// TemaProvider ve KaydedilenlerProvider tüm ekranları sarar;
// böylece her ekran temaya ve kaydedilenler listesine erişebilir.
import { StatusBar } from 'expo-status-bar';
import { KaydedilenlerProvider } from './src/context/KaydedilenlerContext';
import { TemaProvider, useTema } from './src/context/TemaContext';
import AnaNavigasyon from './src/navigation/AnaNavigasyon';

function Icerik() {
  const { karanlik } = useTema();

  return (
    <>
      {/* Karanlık temada üst bardaki saat/pil yazıları açık renk olsun. */}
      <StatusBar style={karanlik ? 'light' : 'dark'} />
      <AnaNavigasyon />
    </>
  );
}

export default function App() {
  return (
    <TemaProvider>
      <KaydedilenlerProvider>
        <Icerik />
      </KaydedilenlerProvider>
    </TemaProvider>
  );
}
