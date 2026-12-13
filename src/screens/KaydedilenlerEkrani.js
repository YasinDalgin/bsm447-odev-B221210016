// KAYDEDİLENLER EKRANI
// Kaydedilen karakterler AsyncStorage'dan gelir (KaydedilenlerContext),
// bu yüzden uygulama kapatılıp açılınca yerinde durur.
import { FlatList, StyleSheet, Text, View } from 'react-native';
import KarakterSatiri from '../components/KarakterSatiri';
import { useKaydedilenler } from '../context/KaydedilenlerContext';
import { useTema } from '../context/TemaContext';

export default function KaydedilenlerEkrani({ navigation }) {
  const { renkler } = useTema();
  const { kaydedilenler } = useKaydedilenler();

  return (
    <View style={[styles.ekran, { backgroundColor: renkler.arkaPlan }]}>
      <FlatList
        data={kaydedilenler}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <KarakterSatiri
            karakter={item}
            onPress={() => navigation.navigate('Detay', { karakter: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={[styles.bos, { color: renkler.ikinciYazi }]}>
            Henüz kayıt yok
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
  listeIci: {
    paddingVertical: 8,
  },
  bos: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 40,
  },
});
