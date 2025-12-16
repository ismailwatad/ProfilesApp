/**
 * Profil Listesi Ekranı
 * 
 * Bu ekran, API'den sayfalanmış profil listesini çeker ve gösterir.
 * Özellikler:
 * - Sonsuz kaydırma (infinite scroll) ile sayfalama
 * - Aşağı çekerek yenileme (pull-to-refresh)
 * - Yükleme ve hata durumları için UI
 * - Profil kartına tıklayınca detay ekranına yönlendirme
 */

import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { api } from '../api/client';

export default function ProfilesListScreen({ navigation }) {
  // State yönetimi: Liste verisi, sayfa numarası ve durumlar
  const [profiles, setProfiles] = useState([]); // Profil listesi
  const [page, setPage] = useState(1); // Mevcut sayfa numarası
  const [loading, setLoading] = useState(false); // Yükleme durumu
  const [error, setError] = useState(null); // Hata mesajı
  const [hasMore, setHasMore] = useState(true); // Daha fazla veri var mı?
  const [refreshing, setRefreshing] = useState(false); // Yenileme durumu

  /**
   * Sayfalanmış profil verilerini API'den çeker
   * @param {number} pageToLoad - Yüklenecek sayfa numarası (varsayılan: mevcut sayfa)
   */
  const fetchProfiles = async (pageToLoad = page) => {
    // Zaten yükleme yapılıyorsa veya daha fazla veri yoksa işlemi durdur
    if (loading) return;
    if (!hasMore && pageToLoad !== 1) return;

    setLoading(true);
    setError(null);

    try {
      // API'den profil listesini çek
      const res = await api.get(`/profiles?page=${pageToLoad}&limit=10`);
      const data = res.data || [];

      // İlk sayfa ise listeyi değiştir, değilse sonuna ekle (sonsuz kaydırma)
      setProfiles((prev) => (pageToLoad === 1 ? data : [...prev, ...data]));

      // Daha fazla veri olup olmadığını kontrol et
      if (data.length === 0 || data.length < 10) {
        setHasMore(false); // Tüm veriler yüklendi
      } else {
        setHasMore(true); // Daha fazla veri var
      }

      // Bir sonraki sayfa numarasını ayarla
      setPage(pageToLoad + 1);
    } catch (err) {
      // Hata durumunda kullanıcıya mesaj göster
      setError(err.message || 'Profiller yüklenemedi. Bağlantınızı kontrol edin.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Bileşen ilk yüklendiğinde ilk sayfayı çek
  useEffect(() => {
    fetchProfiles(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Aşağı çekerek yenileme (pull-to-refresh) işlevi
   * Listeyi sıfırlar ve ilk sayfayı tekrar yükler
   */
  const onRefresh = async () => {
    setRefreshing(true);
    setHasMore(true);
    await fetchProfiles(1);
    setRefreshing(false);
  };

  /**
   * FlatList için her bir profil kartını render eder
   * Karta tıklanınca detay ekranına yönlendirir
   */
  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => navigation.navigate('ProfileDetail', { id: item.id })}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.email}>{item.email}</Text>
    </Pressable>
  );

  /**
   * Sonsuz kaydırma sırasında alt kısımda gösterilecek yükleme göstergesi
   * Sadece yükleme yapılırken ve yenileme yapılmazken gösterilir
   */
  const renderFooter = () => {
    if (!loading || refreshing) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  };

  /**
   * Boş durum: Veri yoksa kullanıcıya bilgi mesajı gösterir
   * Yükleme sırasında gösterilmez
   */
  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Profil bulunamadı</Text>
      </View>
    );
  };

  // İlk açılışta yükleme ekranı
  if (loading && profiles.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Profiller yükleniyor...</Text>
      </View>
    );
  }

  // İlk açılışta hata alındığında tam ekran uyarı
  if (error && profiles.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={() => fetchProfiles(1)}>
          <Text style={styles.retryText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable onPress={() => fetchProfiles(page)}>
            <Text style={styles.retryInline}>Yeniden dene</Text>
          </Pressable>
        </View>
      )}
      <FlatList
        data={profiles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        onEndReached={() => fetchProfiles(page)}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 16,
    color: '#d32f2f',
    textAlign: 'center',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  errorBanner: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fdecea',
    borderBottomWidth: 1,
    borderBottomColor: '#f5c6cb',
  },
  retryInline: {
    color: '#007AFF',
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});
