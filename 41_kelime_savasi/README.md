# ⚔️ Kelime Savaşı (Fight List)

Tarayıcıda oynanan, **tek cihaz / sıralı düello** kelime oyunu. Kurulum gerektirmez —
`index.html`'i çift tıkla, oyna.

## Nasıl Oynanır?

1. İki oyuncu ad girer; tur sayısı ve süre seçilir.
2. Her tur rastgele bir **kategori** verilir (örn. "Sıvı Maddeler", "Avrupa Başkentleri").
3. Aynı kategoride iki oyuncu **sırayla** oynar. Süre (varsayılan 40 sn) işlerken
   kategoriye uyan kelimeleri yazıp Enter'a basarsın.
4. Geçerli her kelime puan kazandırır. **Nadir kelimeler 🌟 daha çok puan** verir
   (10 yerine 25). Yanlış/uydurma kelime kabul edilmez.
5. Tüm turların sonunda toplam puanı yüksek olan kazanır.

> Türkçe karakter ve büyük/küçük harf duyarsızdır — `İstanbul`, `istanbul`, `ıstanbul` aynı sayılır.

## Özellikler

- 12 kategori, kategori başına 25–40 kelimelik doğrulama listesi (`words.js`).
- Nadir kelime bonusu, canlı puan ve geri sayım.
- Sıralı hot-seat akışı, tur arası özet ve final skor tablosu.

## Kategori Eklemek

`words.js` içindeki `CATEGORIES` dizisine yeni bir nesne ekle:
`{ name, words: [...], rare: [...] }`. `rare` listesindekiler bonus puanlıdır.
