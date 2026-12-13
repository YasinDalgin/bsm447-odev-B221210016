// LİSTE EKRANI
// - fetch + useEffect ile API'den robot karakterleri çeker
// - FlatList ile listeler (keyExtractor: id)
// - TextInput ile büyük/küçük harfe duyarsız arama yapar
// - Konuya özel: liste sonuna gelince info.next sayfası eklenir (onEndReached)
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ILK_SAYFA_ADRESI, sayfaGetir } from '../api/karakterler';
import KarakterSatiri from '../components/KarakterSatiri';
import { useTema } from '../context/TemaContext';

export default function ListeEkrani({ navigation }) {
  const { renkler } = useTema();

  const [karakterler, setKarakterler] = useState([]);
  const [sonrakiAdres, setSonrakiAdres] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [dahaYukleniyor, setDahaYukleniyor] = useState(false);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');

  // onEndReached art arda iki kez tetiklenebilir; aynı sayfanın iki kez
  // eklenmemesi için anlık bir bayrak tutuyoruz (ref, yeniden çizim beklemez).
  const istekSuruyor = useRef(false);

  // Ekran ilk açıldığında bir kez çalışır.
  useEffect(() => {
    ilkSayfayiYukle();
  }, []);

  async function ilkSayfayiYukle() {
    setYukleniyor(true);
    setHata(null);
    try {
      const veri = await sayfaGetir(ILK_SAYFA_ADRESI);
      setKarakterler(veri.results);
      setSonrakiAdres(veri.info.next);
    } catch (e) {
      setHata('Veri alınamadı. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
    }
  }

  async function sonrakiSayfayiYukle() {
    // Sonraki sayfa yoksa (info.next null) ya da zaten istek varsa çık.
    if (!sonrakiAdres || istekSuruyor.current) return;

    istekSuruyor.current = true;
    setDahaYukleniyor(true);
    try {
      const veri = await sayfaGetir(sonrakiAdres);
      // Yeni sayfayı mevcut listenin sonuna ekle.
      setKarakterler((onceki) => [...onceki, ...veri.results]);
      setSonrakiAdres(veri.info.next);
    } catch (e) {
      // Sonraki sayfa gelmezse mevcut liste kalır; kullanıcı aşağı kaydırınca yeniden denenir.
    } finally {
      istekSuruyor.current = false;
      setDahaYukleniyor(false);
    }
  }

  // Arama: hem aranan metin hem karakter adı küçük harfe çevrilip karşılaştırılır.
  const aranan = arama.trim().toLowerCase();
  const gosterilenler = karakterler.filter((k) =>
    k.name.toLowerCase().includes(aranan)
  );

  if (yukleniyor) {
    return (
      <View style={[styles.orta, { backgroundColor: renkler.arkaPlan }]}>
        <ActivityIndicator size="large" color={renkler.vurgu} />
      </View>
    );
  }

  if (hata) {
    return (
      <View style={[styles.orta, { backgroundColor: renkler.arkaPlan }]}>
        <Text style={[styles.mesaj, { color: renkler.yazi }]}>{hata}</Text>
        <Pressable
          onPress={ilkSayfayiYukle}
          style={[styles.dugme, { backgroundColor: renkler.vurgu }]}
        >
          <Text style={styles.dugmeYazi}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.ekran, { backgroundColor: renkler.arkaPlan }]}>
      <TextInput
        value={arama}
        onChangeText={setArama}
        placeholder="Robot ara..."
        placeholderTextColor={renkler.ikinciYazi}
        autoCorrect={false}
        style={[
          styles.arama,
          {
            backgroundColor: renkler.kart,
            color: renkler.yazi,
            borderColor: renkler.kenar,
          },
        ]}
      />

      <FlatList
        data={gosterilenler}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <KarakterSatiri
            karakter={item}
            // Detay ekranı kaydı navigasyon parametresiyle alır.
            onPress={() => navigation.navigate('Detay', { karakter: item })}
          />
        )}
        onEndReached={sonrakiSayfayiYukle}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          dahaYukleniyor ? (
            <ActivityIndicator style={styles.altGosterge} color={renkler.vurgu} />
          ) : null
        }
        ListEmptyComponent={
          <Text style={[styles.mesaj, { color: renkler.ikinciYazi }]}>
            Sonuç bulunamadı
          </Text>
        }
        contentContainerStyle={styles.listeIci}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
  },
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  arama: {
    margin: 12,
    marginBottom: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 16,
  },
  listeIci: {
    paddingBottom: 16,
  },
  altGosterge: {
    marginVertical: 16,
  },
  mesaj: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 24,
  },
  dugme: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  dugmeYazi: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
