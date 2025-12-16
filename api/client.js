/**
 * API İstemci Yapılandırması
 * 
 * Bu dosya, Axios kullanarak API isteklerini yönetir.
 * Ortam değişkenlerinden (.env) API base URL'ini alır ve
 * tüm HTTP istekleri için merkezi bir yapılandırma sağlar.
 * 
 * Özellikler:
 * - Otomatik hata yakalama ve kullanıcı dostu mesajlar
 * - 10 saniye zaman aşımı
 * - Response interceptor ile hata yönetimi
 */

import axios from 'axios';

/**
 * API temel adresi .env dosyasından alınıyor
 * ÖNEMLİ: Cihaz IP adresini ve portu doğru girmelisiniz
 * localhost veya 127.0.0.1 kullanmayın - mobil cihaz erişemez
 */
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

// Geliştirme ortamında API base URL eksikse uyarı ver
if (!API_BASE_URL && __DEV__) {
  console.warn('API base URL is missing. Set EXPO_PUBLIC_API_BASE_URL in .env');
}

// Geliştirme sırasında env değişkeninin yüklendiğini doğrulamak için log
if (__DEV__) {
  console.log('API base URL:', API_BASE_URL);
}

/**
 * Axios instance oluşturuluyor
 * Tüm API istekleri bu instance üzerinden yapılacak
 */
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 saniye zaman aşımı
});

/**
 * Response Interceptor: Tüm API yanıtlarını yakalar
 * Hata durumlarında kullanıcı dostu mesajlar döndürür
 */
api.interceptors.response.use(
  // Başarılı yanıtları olduğu gibi döndür
  (response) => response,
  // Hata durumlarını işle
  (error) => {
    // Ağ hatası veya zaman aşımı (sunucuya ulaşılamadı)
    if (!error.response) {
      return Promise.reject(new Error('Ağ hatası. Bağlantınızı kontrol edin.'));
    }
    // 404: Kaynak bulunamadı
    if (error.response.status === 404) {
      return Promise.reject(new Error('Kaynak bulunamadı'));
    }
    // 5xx: Sunucu hatası
    if (error.response.status >= 500) {
      return Promise.reject(new Error('Sunucu hatası. Lütfen daha sonra tekrar deneyin.'));
    }
    // Diğer hataları olduğu gibi döndür
    return Promise.reject(error);
  }
);
