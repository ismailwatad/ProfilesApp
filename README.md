# Profiller Dizini Uygulaması (ProfilesApp)

React Native Lab 5 projesi için geliştirilmiş mobil uygulama. Bu uygulama, yerel bir Express.js sunucusu ile iletişim kurarak profil verilerini çeker, sayfalanmış bir listede gösterir ve kullanıcıların profil detaylarını görüntülemesine olanak tanır.

## Geliştirici Bilgileri

- **Öğrenci Adı:** [ISMAIL WATAD]
- **Öğrenci Numarası:** [210404918]

## İçindekiler

- [Özellikler](#özellikler)
- [Teknolojiler](#teknolojiler)
- [Ön Koşullar](#ön-koşullar)
- [Kurulum](#kurulum)
- [Kullanım](#kullanım)
- [API Endpoints](#api-endpoints)
- [Yapılandırma](#yapılandırma)
- [Sorun Giderme](#sorun-giderme)

## Özellikler

- Sayfalanmış profil listesi (pagination)
- Sonsuz kaydırma (infinite scroll)
- Aşağı çekerek yenileme (pull-to-refresh)
- Profil detay ekranı
- Yükleme ve hata durumları için kullanıcı dostu arayüz
- Ağ hataları için otomatik hata yönetimi
- React Navigation ile ekranlar arası geçiş

## Teknolojiler

- **React Native** - Mobil uygulama framework'ü
- **Expo** - Geliştirme platformu (SDK 54)
- **React Navigation** - Navigasyon kütüphanesi
- **Axios** - HTTP istekleri için istemci
- **Express.js** - Backend API sunucusu
- **Node.js** - Sunucu çalışma ortamı

## Ön Koşullar

Aşağıdaki yazılımların sisteminizde kurulu olması gerekmektedir:

- Node.js (v18 veya üzeri)
- npm veya yarn
- Expo Go uygulaması (iOS/Android cihazınızda)
- Git (opsiyonel)

## Kurulum

### 1. Projeyi Klonlayın veya İndirin

```bash
git clone <repository-url>
cd ProfilesApp
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Ortam Değişkenlerini Yapılandırın

Proje kök dizininde `.env` dosyası oluşturun:

```env
EXPO_PUBLIC_API_BASE_URL=http://<SİZİN_IP_ADRESİNİZ>:3000
```

**ÖNEMLİ:**
- `<SİZİN_IP_ADRESİNİZ>` yerine bilgisayarınızın IP adresini yazın
- IP adresinizi bulmak için:
  - **Windows:** `ipconfig` komutunu çalıştırın ve `IPv4 Address` değerini bulun
  - **Mac/Linux:** `ifconfig` veya `ip addr show` komutunu kullanın
- `localhost` veya `127.0.0.1` kullanmayın - mobil cihaz erişemez
- Telefonunuz ve bilgisayarınız aynı Wi-Fi ağında olmalıdır

**Örnek:**
```env
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.100:3000
```

### 4. Sunucuyu Başlatın

Bir terminal penceresinde:

```bash
npm run server
```

Sunucu `http://0.0.0.0:3000` adresinde çalışmaya başlayacaktır.

### 5. Uygulamayı Başlatın

Başka bir terminal penceresinde:

```bash
npm start
```

veya

```bash
npx expo start
```

Expo CLI menüsünde "Proceed anonymously" seçeneğini seçin ve QR kodu Expo Go uygulaması ile tarayın.

## Kullanım

1. **Profil Listesi:** Uygulama açıldığında otomatik olarak profil listesi yüklenir
2. **Sonsuz Kaydırma:** Listenin sonuna kaydırdığınızda otomatik olarak daha fazla profil yüklenir
3. **Yenileme:** Ekranı aşağı çekerek listeyi yenileyebilirsiniz
4. **Detay Görüntüleme:** Bir profil kartına dokunarak detay ekranına geçebilirsiniz
5. **Geri Dönme:** Detay ekranından geri butonuna basarak listeye dönebilirsiniz

## API Endpoints

Sunucu aşağıdaki endpoint'leri sağlar:

### `GET /`
Sağlık kontrolü endpoint'i. Sunucunun çalıştığını doğrular.

**Yanıt:**
```json
{
  "message": "Profiles API is running"
}
```

### `GET /profiles?page=1&limit=10`
Sayfalanmış profil listesi döndürür.

**Query Parametreleri:**
- `page` (opsiyonel): Sayfa numarası (varsayılan: 1)
- `limit` (opsiyonel): Sayfa başına kayıt sayısı (varsayılan: 10)

**Yanıt:**
```json
[
  {
    "id": 1,
    "name": "User 1",
    "email": "user1@example.com",
    "age": 20,
    "phone": "+1-555-0101",
    "bio": "Software developer passionate about mobile apps"
  },
  ...
]
```

### `GET /profiles/:id`
Belirli bir profilin detaylarını döndürür.

**URL Parametresi:**
- `id`: Profil ID'si

**Yanıt:**
```json
{
  "id": 1,
  "name": "User 1",
  "email": "user1@example.com",
  "age": 20,
  "phone": "+1-555-0101",
  "bio": "Software developer passionate about mobile apps"
}
```

**Hata Yanıtı (404):**
```json
{
  "message": "Profile not found"
}
```

## Yapılandırma

### Port Değiştirme

Sunucu portunu değiştirmek için `server.js` dosyasındaki `PORT` değişkenini düzenleyin:

```javascript
const PORT = 3000; // İstediğiniz port numarası
```

`.env` dosyasındaki URL'yi de buna göre güncelleyin.

### Timeout Ayarlama

API istekleri için timeout süresini değiştirmek için `api/client.js` dosyasını düzenleyin:

```javascript
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // Milisaniye cinsinden (10 saniye)
});
```

## Sorun Giderme

### "Ağ hatası. Bağlantınızı kontrol edin."

**Olası Nedenler:**
1. Sunucu çalışmıyor olabilir
2. IP adresi yanlış olabilir
3. Güvenlik duvarı portu engelliyor olabilir
4. Telefon ve bilgisayar farklı ağlarda olabilir

**Çözümler:**
1. Sunucunun çalıştığından emin olun: `npm run server`
2. IP adresinizi kontrol edin: `ipconfig` (Windows) veya `ifconfig` (Mac/Linux)
3. Güvenlik duvarında port 3000'i açın
4. Her iki cihazın da aynı Wi-Fi ağında olduğundan emin olun

### "Project is incompatible with this version of Expo Go"

Expo Go uygulamanızın SDK versiyonu projenizden farklı olabilir. Expo Go'yu App Store/Play Store'dan güncelleyin.

### Sunucuya Tarayıcıdan Erişilemiyor

1. Sunucunun `0.0.0.0` üzerinde dinlediğinden emin olun (kodda zaten var)
2. Windows Güvenlik Duvarı'nda port 3000'i açın:
   ```powershell
   netsh advfirewall firewall add rule name="Profiles API 3000" dir=in action=allow protocol=TCP localport=3000
   ```
3. Tarayıcıdan test edin: `http://<IP_ADRESİNİZ>:3000/profiles?page=1&limit=5`

### Expo Go'da Uygulama Açılmıyor

1. Expo CLI'yi güncelleyin: `npm install -g expo-cli@latest`
2. Cache'i temizleyin: `npx expo start --clear`
3. Telefonunuzun ve bilgisayarınızın aynı ağda olduğundan emin olun

## Proje Yapısı

```
ProfilesApp/
├── api/
│   └── client.js          # Axios API istemci yapılandırması
├── assets/                 # Görseller ve ikonlar
├── screens/
│   ├── ProfilesListScreen.js    # Profil listesi ekranı
│   └── ProfileDetailScreen.js   # Profil detay ekranı
├── App.js                  # Ana uygulama bileşeni
├── app.json                # Expo yapılandırması
├── server.js               # Express.js API sunucusu
├── package.json            # Proje bağımlılıkları
├── .env                    # Ortam değişkenleri (oluşturulmalı)
└── README.md              # Bu dosya
```

##  Notlar

- Bu proje, React Native Lab 5 için geliştirilmiştir
- Sunucu mock data (sağlanan veri) kullanır - gerçek bir veritabanı bağlantısı yoktur
- Geliştirme ortamında kullanım için tasarlanmıştır
- Production ortamı için ek güvenlik önlemleri alınmalıdır

## Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

---

**Teşekkürler**
