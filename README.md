# Robot Rehberi · BSM447 Dönem Ödevi

| | |
|---|---|
| **Öğrenci no** | B221210016 |
| **Konu** | K22 · Rick and Morty Karakterleri (Rick and Morty API) |
| **Varyant** | c · Robotlar — `https://rickandmortyapi.com/api/character?species=Robot` |
| **Ek kural** | 7 · Karanlık / aydınlık tema |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |
| **Teknoloji** | React Native + Expo (SDK 58), JavaScript, React Navigation 7 |

## Ekranlar

| Ekran | Ne yapar |
|---|---|
| **Liste** (`src/screens/ListeEkrani.js`) | Robotları API'den `fetch` + `useEffect` ile çeker, `FlatList` ile listeler. Üstteki arama kutusu büyük/küçük harfe duyarsız süzer. Liste sonuna gelince `info.next` sayfası eklenir (`onEndReached`). |
| **Detay** (`src/screens/DetayEkrani.js`) | Karakteri `route.params` ile alır; tür, cinsiyet, köken, son konum ve bölüm sayısını gösterir. "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır. |
| **Kaydedilenler** (`src/screens/KaydedilenlerEkrani.js`) | Kaydedilen robotlar. AsyncStorage'da tutulduğu için uygulama kapatılıp açılınca yerinde durur. |

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab), Detay bunların üstünde Stack ile açılır (`src/navigation/AnaNavigasyon.js`).

## Konuya özel beklenti

- **Durum rozeti:** Alive yeşil, Dead kırmızı, unknown gri (`src/components/DurumRozeti.js`).
- **Sonraki sayfa:** liste sonuna gelince `info.next` adresindeki sayfa eklenir (`onEndReached`, `ListeEkrani.js`).

## Ek kural 7 · Karanlık / aydınlık tema

Sekmelerin başlığındaki anahtar (`src/components/TemaAnahtari.js`) temayı değiştirir. Seçim AsyncStorage'a `secilenTema` anahtarıyla yazılır; uygulama açılırken okunur ve aynı temayla başlar (`src/context/TemaContext.js`).

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](ekran-goruntuleri/liste.png) | ![Detay](ekran-goruntuleri/detay.png) | ![Kaydedilenler](ekran-goruntuleri/kaydedilenler.png) |

## Bağlantılar

- **APK:** _(eas build bağlantısı buraya)_
- **Ekran kaydı (≤ 1 dk):** _(video bağlantısı buraya)_

## Çalıştırma

```bash
npm install
npx expo start
```

APK üretimi:

```bash
npx eas-cli@latest build -p android --profile preview
```
