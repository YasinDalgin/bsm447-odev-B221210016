// NAVİGASYON DÜZENİ
// Stack Navigator
//  ├─ "Sekmeler"  → Bottom Tab Navigator
//  │     ├─ "Liste"
//  │     └─ "Kaydedilenler"
//  └─ "Detay"     → sekmelerin üstünde açılır
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import TemaAnahtari from '../components/TemaAnahtari';
import { useTema } from '../context/TemaContext';
import DetayEkrani from '../screens/DetayEkrani';
import KaydedilenlerEkrani from '../screens/KaydedilenlerEkrani';
import ListeEkrani from '../screens/ListeEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Sekmeler() {
  const { renkler } = useTema();

  return (
    <Tab.Navigator
      screenOptions={{
        headerRight: () => <TemaAnahtari />,
        tabBarActiveTintColor: renkler.vurgu,
      }}
    >
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{
          title: 'Robotlar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AnaNavigasyon() {
  const { karanlik, renkler } = useTema();

  // React Navigation'ın kendi temasını bizim renklerimizle birleştiriyoruz;
  // böylece başlık ve sekme çubuğu da temaya uyar.
  const temelTema = karanlik ? DarkTheme : DefaultTheme;
  const navigasyonTemasi = {
    ...temelTema,
    colors: {
      ...temelTema.colors,
      primary: renkler.vurgu,
      background: renkler.arkaPlan,
      card: renkler.kart,
      text: renkler.yazi,
      border: renkler.kenar,
    },
  };

  return (
    <NavigationContainer theme={navigasyonTemasi}>
      <Stack.Navigator>
        <Stack.Screen
          name="Sekmeler"
          component={Sekmeler}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetayEkrani}
          // Başlıkta seçilen karakterin adı yazar.
          options={({ route }) => ({
            title: route.params.karakter.name,
            headerBackTitle: 'Geri',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
