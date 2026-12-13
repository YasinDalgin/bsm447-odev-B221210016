// Rick and Morty API ile ilgili her şey bu dosyada.
// Varyant c · Robotlar: species=Robot ile süzülmüş karakterler.
export const ILK_SAYFA_ADRESI =
  'https://rickandmortyapi.com/api/character?species=Robot';

// Verilen adresteki sayfayı çeker.
// Cevap şu biçimdedir: { info: { count, pages, next, prev }, results: [...] }
export async function sayfaGetir(adres) {
  const cevap = await fetch(adres);

  // fetch, 404 / 500 gibi durumlarda hata fırlatmaz; bunu biz kontrol ediyoruz.
  if (!cevap.ok) {
    throw new Error('Sunucu hatası: ' + cevap.status);
  }

  return cevap.json();
}
