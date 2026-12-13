// Ek kural 7: sekmelerin başlığındaki tema anahtarı (Switch).
import { StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../context/TemaContext';

export default function TemaAnahtari() {
  const { karanlik, temaDegistir, renkler } = useTema();

  return (
    <View style={styles.kutu}>
      <Ionicons
        name={karanlik ? 'moon' : 'sunny'}
        size={18}
        color={renkler.yazi}
      />
      <Switch
        value={karanlik}
        onValueChange={temaDegistir}
        trackColor={{ true: renkler.vurgu }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kutu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginRight: 12,
  },
});
