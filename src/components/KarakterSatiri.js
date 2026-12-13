// Liste ve Kaydedilenler ekranlarında kullanılan tek satır.
// Listede istenenler: name, image, status.
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTema } from '../context/TemaContext';
import DurumRozeti from './DurumRozeti';

export default function KarakterSatiri({ karakter, onPress }) {
  const { renkler } = useTema();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.satir,
        { backgroundColor: renkler.kart, borderColor: renkler.kenar },
      ]}
    >
      <Image source={{ uri: karakter.image }} style={styles.resim} />
      <View style={styles.bilgi}>
        <Text style={[styles.ad, { color: renkler.yazi }]}>{karakter.name}</Text>
        <DurumRozeti durum={karakter.status} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginHorizontal: 12,
    marginVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
  },
  resim: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  bilgi: {
    flex: 1,
    marginLeft: 12,
    gap: 6,
  },
  ad: {
    fontSize: 16,
    fontWeight: '600',
  },
});
