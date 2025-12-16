/**
 * Express.js API Sunucusu
 * 
 * Bu sunucu, React Native uygulaması için backend API sağlar.
 * Profil verilerini sayfalama (pagination) ile döndürür ve
 * tek bir profil detayını getirir.
 * 
 * Önemli: Sunucu 0.0.0.0 üzerinde dinler, böylece aynı ağdaki
 * cihazlardan erişilebilir (localhost yerine).
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

/**
 * ============================
 * MIDDLEWARE (ARA YAZILIM)
 * ============================
 */

// CORS: Tüm kaynaklardan gelen isteklere izin ver
// Bu, mobil uygulamanın sunucuya erişebilmesi için gereklidir
app.use(cors());

// JSON formatındaki request body'lerini parse et
app.use(express.json());

/**
 * ============================
 * MOCK DATA (SAĞLANAN VERİ)
 * ============================
 */

// 50 adet örnek profil verisi oluşturuluyor
const profiles = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  age: 20 + (i % 15), // 20-34 yaş arası
  phone: `+1-555-01${String(i + 1).padStart(2, '0')}`,
  bio: 'Software developer passionate about mobile apps',
}));

/**
 * ============================
 * ROUTES (YÖNLENDİRMELER)
 * ============================
 */

// Sağlık kontrolü endpoint'i - Sunucunun çalıştığını doğrular
app.get('/', (req, res) => {
  res.json({ message: 'Profiles API is running' });
});

/**
 * GET /profiles?page=1&limit=10
 * Sayfalanmış profil listesi döndürür
 * 
 * Query parametreleri:
 * - page: Sayfa numarası (varsayılan: 1)
 * - limit: Sayfa başına kayıt sayısı (varsayılan: 10)
 */
app.get('/profiles', (req, res) => {
  const page = req.query.page ? parseInt(req.query.page) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit) : 10;

  // Sayfalama için başlangıç ve bitiş indekslerini hesapla
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  // İlgili sayfadaki profilleri al
  const paginatedProfiles = profiles.slice(startIndex, endIndex);

  res.json(paginatedProfiles);
});

/**
 * GET /profiles/:id
 * Belirli bir profilin detaylarını döndürür
 * 
 * URL parametresi:
 * - id: Profil ID'si
 */
app.get('/profiles/:id', (req, res) => {
  const id = parseInt(req.params.id);

  // ID'ye göre profili bul
  const profile = profiles.find(p => p.id === id);

  // Profil bulunamazsa 404 hatası döndür
  if (!profile) {
    return res.status(404).json({ message: 'Profile not found' });
  }

  res.json(profile);
});

/**
 * ============================
 * SUNUCUYU BAŞLAT
 * ============================
 */

// Sunucu 0.0.0.0 üzerinde dinliyor (tüm ağ arayüzleri)
// Bu sayede aynı ağdaki cihazlardan erişilebilir
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Network access: http://<YOUR_IP>:${PORT}`);
});
