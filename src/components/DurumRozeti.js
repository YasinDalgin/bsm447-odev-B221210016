// Konuya özel beklenti: durum rozeti.
// Alive yeşil, Dead kırmızı, unknown gri.
import { StyleSheet, Text, View } from 'react-native';

const DURUMLAR = {
  Alive: { yazi: 'Hayatta', renk: '#2E9E44' },
  Dead: { yazi: 'Ölü', renk: '#D63A2F' },
  unknown: { yazi: 'Bilinmiyor', renk: '#8A939C' },
};

// style: dışarıdan ek stil verilebilsin (ör. detayda ortalamak için).
export default function DurumRozeti({ durum, style }) {
  // API'den beklenmedik bir değer gelirse "unknown" gibi davran.
  const bilgi = DURUMLAR[durum] || DURUMLAR.unknown;

  return (
    <View style={[styles.rozet, { backgroundColor: bilgi.renk }, style]}>
      <Text style={styles.yazi}>{bilgi.yazi}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  rozet: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  yazi: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});
