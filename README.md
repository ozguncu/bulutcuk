# ☁️ Bulut İngilizce Akademisi (2. Sınıf)

İlkokul 2. sınıf İngilizce bültenlerini (1. haftadan 10. haftaya kadar) oyunlaştıran; **iPad, Mac ve PC** uyumlu, tamamen çevrimdışı/bağımsız çalışabilen web uygulaması.

## ✨ Özellikler
- **5 Tematik Macera Adası:** 158 kelime, 53 gramer cümlesi, 24 fonetik sorusu (Bülten 1–10).
- **4 Oyun Modu:** Bulut Kartları (3D Flashcard), Dinle ve Yakala (Anti-Spam Quiz), Cümle Treni (Gramer Yapbozu), Ses Avı (Fonetik).
- **19 Özel Pastel SVG Çıkartma:** Hiçbir dış görsel bağlantısına ihtiyaç duymaz; oyun bittikçe Sürpriz Bulut Paketinden açılır.
- **Veli Köşesi:** Zorlanılan kelimelerin raporu, tek tıkla Kurtarma Turu ve cihazlar arası JSON yedekleme.

## 🚀 GitHub Pages ile Yayına Alma (1 Dakika)
1. GitHub'da yeni bir repo oluşturun (ör. `bulut-ingilizce`).
2. Bu klasördeki tüm dosya ve `data/` klasörünü repoya yükleyin (`Add file → Upload files` veya `git push`).
3. Repo ayarlarından **Settings → Pages → Source: Deploy from a branch (`main` / `root`)** seçip kaydedin.
4. 1 dakika içinde siteniz `https://KULLANICI_ADINIZ.github.io/bulut-ingilizce/` adresinde açılacaktır.

## 📱 iPad'de Uygulama Gibi Kullanma
1. iPad'de **Safari** üzerinden GitHub Pages linkinizi açın.
2. Sağ üstteki **Paylaş (↑)** simgesine dokunun.
3. **Ana Ekrana Ekle (Add to Home Screen)** seçeneğine basın.
4. Artık ana ekranda Bulutçuk ikonuyla tam ekran gerçek bir uygulama gibi çalışır ve tüm yıldız/çıkartmalar iPad'de kalıcı olarak saklanır.

## ➕ Yeni Bülten ve Çıkartma Nasıl Eklenir? (11. Hafta ve Sonrası)
Uygulama tamamen modülerdir; ana kodlara (`index.html`, `app.js`, `style.css`) dokunmanız gerekmez:
- **Yeni Kelime / Bülten:** `data/islands.js` dosyasındaki `window.BULUT_ISLANDS` dizisinin sonuna yeni bir ada objesi ekleyin (veya mevcut bir adanın `words` / `sentences` / `phonics` listesine yeni satırlar yapıştırın).
- **Yeni Çıkartma:** `data/stickers.js` dosyasındaki `window.BULUT_STICKERS` dizisinin sonuna yeni SVG objesi ekleyin. Albüm ve sürpriz paket havuzu otomatik olarak genişler.
