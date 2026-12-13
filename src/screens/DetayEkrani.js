// DETAY EKRANI
// Seçilen karakter route.params ile gelir (global değişken yok).
// Detayda istenenler: species, gender, origin.name, location.name,
// bölüm sayısı (episode.length). "Kaydet / Kaydedilenlerden çıkar" düğmesi burada.
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import DurumRozeti from '../components/DurumRozeti';
import { useKaydedilenler } from '../context/KaydedilenlerContext';
import { useTema } from '../context/TemaContext';

const CINSIYETLER = {
  Male: 'Erkek',
  Female: 'Kadın',
  Genderless: 'Cinsiyetsiz',
  unknown: 'Bilinmiyor',
};

export default function DetayEkrani({ route }) {
  const { karakter } = route.params;
  const { renkler } = useTema();
  const { kayitliMi, kaydet, cikar } = useKaydedilenler();

  const kayitli = kayitliMi(karakter.id);

  function dugmeyeBasildi() {
    if (kayitli) {
      cikar(karakter.id);
    } else {
      kaydet(karakter);
    }
  }

  // Ekranda gösterilecek bilgiler: [etiket, değer]
  const bilgiler = [
    ['Tür', karakter.species],
    ['Cinsiyet', CINSIYETLER[karakter.gender] || karakter.gender],
    ['Köken', karakter.origin.name],
    ['Son konum', karakter.location.name],
    ['Bölüm sayısı', karakter.episode.length],
  ];

  return (
    <ScrollView
      style={{ backgroundColor: renkler.arkaPlan }}
      contentContainerStyle={styles.icerik}
    >
      <Image source={{ uri: karakter.image }} style={styles.resim} />

      <Text style={[styles.ad, { color: renkler.yazi }]}>{karakter.name}</Text>
      <DurumRozeti durum={karakter.status} style={styles.rozet} />

      <View
        style={[
          styles.kart,
          { backgroundColor: renkler.kart, borderColor: renkler.kenar },
        ]}
      >
        {bilgiler.map(([etiket, deger]) => (
          <View key={etiket} style={styles.satir}>
            <Text style={[styles.etiket, { color: renkler.ikinciYazi }]}>
              {etiket}
            </Text>
            <Text style={[styles.deger, { color: renkler.yazi }]}>{deger}</Text>
          </View>
        ))}
      </View>

      <Pressable
        onPress={dugmeyeBasildi}
        style={[
          styles.dugme,
          { backgroundColor: kayitli ? renkler.tehlike : renkler.vurgu },
        ]}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  icerik: {
    alignItems: 'center',
    padding: 20,
    gap: 12,
  },
  resim: {
    width: 220,
    height: 220,
    borderRadius: 16,
  },
  ad: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  rozet: {
    alignSelf: 'center',
  },
  kart: {
    alignSelf: 'stretch',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    gap: 12,
  },
  etiket: {
    fontSize: 15,
  },
  deger: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'right',
  },
  dugme: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 4,
  },
  dugmeYazi: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
