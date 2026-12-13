// Kaydedilen karakterler. Kalıcı veri yöntemi: AsyncStorage.
// Liste JSON metnine çevrilip tek bir anahtar altında saklanır;
// uygulama kapatılıp açılınca buradan geri okunur.
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KAYIT_ANAHTARI = 'kaydedilenKarakterler';

const KaydedilenlerContext = createContext(null);

export function KaydedilenlerProvider({ children }) {
  const [kaydedilenler, setKaydedilenler] = useState([]);

  // Açılışta kayıtlı listeyi oku.
  useEffect(() => {
    async function kayitlariOku() {
      const metin = await AsyncStorage.getItem(KAYIT_ANAHTARI);
      if (metin !== null) {
        setKaydedilenler(JSON.parse(metin));
      }
    }
    kayitlariOku();
  }, []);

  // Hem ekrandaki listeyi hem de telefondaki kaydı günceller.
  async function listeyiGuncelle(yeniListe) {
    setKaydedilenler(yeniListe);
    await AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(yeniListe));
  }

  function kayitliMi(id) {
    return kaydedilenler.some((k) => k.id === id);
  }

  function kaydet(karakter) {
    if (kayitliMi(karakter.id)) return;
    listeyiGuncelle([...kaydedilenler, karakter]);
  }

  function cikar(id) {
    listeyiGuncelle(kaydedilenler.filter((k) => k.id !== id));
  }

  return (
    <KaydedilenlerContext.Provider
      value={{ kaydedilenler, kaydet, cikar, kayitliMi }}
    >
      {children}
    </KaydedilenlerContext.Provider>
  );
}

export function useKaydedilenler() {
  return useContext(KaydedilenlerContext);
}
