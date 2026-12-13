// Ek kural 7 · Karanlık / aydınlık tema
// Anahtarla tema değişir, seçim AsyncStorage'a yazılır,
// uygulama bir sonraki açılışta aynı temayla başlar.
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TEMA_ANAHTARI = 'secilenTema';

// İki temanın renkleri. Ekranlar renkleri buradan alır.
const acikRenkler = {
  arkaPlan: '#F2F4F7',
  kart: '#FFFFFF',
  yazi: '#1B1F24',
  ikinciYazi: '#5F6B7A',
  kenar: '#E1E5EA',
  vurgu: '#2F8F3A',
  tehlike: '#C0392B',
};

const koyuRenkler = {
  arkaPlan: '#0F1418',
  kart: '#1A2128',
  yazi: '#ECF0F3',
  ikinciYazi: '#9AA7B4',
  kenar: '#2A333C',
  vurgu: '#4CAF50',
  tehlike: '#E5533D',
};

const TemaContext = createContext(null);

export function TemaProvider({ children }) {
  const [karanlik, setKaranlik] = useState(false);
  const [yuklendi, setYuklendi] = useState(false);

  // Uygulama açılınca kayıtlı temayı oku.
  useEffect(() => {
    async function temayiOku() {
      try {
        const kayitli = await AsyncStorage.getItem(TEMA_ANAHTARI);
        if (kayitli !== null) {
          setKaranlik(kayitli === 'koyu');
        }
      } finally {
        setYuklendi(true);
      }
    }
    temayiOku();
  }, []);

  // Anahtara basılınca temayı değiştir ve seçimi sakla.
  async function temaDegistir() {
    const yeniDeger = !karanlik;
    setKaranlik(yeniDeger);
    await AsyncStorage.setItem(TEMA_ANAHTARI, yeniDeger ? 'koyu' : 'acik');
  }

  const renkler = karanlik ? koyuRenkler : acikRenkler;

  // Tema okunmadan ekran çizilmesin; yoksa bir an yanlış tema görünür.
  if (!yuklendi) {
    return null;
  }

  return (
    <TemaContext.Provider value={{ karanlik, renkler, temaDegistir }}>
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  return useContext(TemaContext);
}
