/**
 * Profil Detay Ekranı
 * 
 * Bu ekran, seçilen bir profilin detaylı bilgilerini gösterir.
 * Route parametrelerinden profil ID'sini alır ve API'den
 * detay verilerini çeker.
 * 
 * Özellikler:
 * - Profil ID'sine göre dinamik veri çekme
 * - Yükleme ve hata durumları için UI
 * - Tekrar deneme butonu
 * - İsteğe bağlı alanlar (telefon, biyografi) için koşullu render
 */

import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Pressable,
} from 'react-native';
import { api } from '../api/client';

export default function ProfileDetailScreen({ route }) {
  // Route parametrelerinden profil ID'sini al
  const { id } = route.params;
  
  // State yönetimi: Profil verisi ve durumlar
  const [profile, setProfile] = useState(null); // Profil detay verisi
  const [loading, setLoading] = useState(true); // Yükleme durumu
  const [error, setError] = useState(null); // Hata mesajı

  /**
   * API'den profil detaylarını çeker
   * Profil ID'sine göre tek bir profil getirir
   */
  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/profiles/${id}`);
      setProfile(res.data);
    } catch (err) {
      setError(err.message || 'Profil detayları yüklenemedi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Bileşen yüklendiğinde veya ID değiştiğinde profili çek
  useEffect(() => {
    fetchProfile();
  }, [id]);

  // Yükleme durumu: Yükleme göstergesi göster
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Profil yükleniyor...</Text>
      </View>
    );
  }

  // Hata durumu: Hata mesajı ve tekrar deneme butonu göster
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={fetchProfile}>
          <Text style={styles.retryText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  // Profil bulunamadı durumu
  if (!profile) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Profil bulunamadı</Text>
      </View>
    );
  }

  // Başarılı durum: Profil detaylarını göster
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        {/* Profil başlığı */}
        <View style={styles.header}>
          <Text style={styles.name}>{profile.name}</Text>
        </View>

        {/* E-posta bilgisi */}
        <View style={styles.section}>
          <Text style={styles.label}>E-posta</Text>
          <Text style={styles.value}>{profile.email}</Text>
        </View>

        {/* Yaş bilgisi */}
        <View style={styles.section}>
          <Text style={styles.label}>Yaş</Text>
          <Text style={styles.value}>{profile.age}</Text>
        </View>

        {/* Telefon bilgisi (varsa göster) */}
        {profile.phone && (
          <View style={styles.section}>
            <Text style={styles.label}>Telefon</Text>
            <Text style={styles.value}>{profile.phone}</Text>
          </View>
        )}

        {/* Biyografi (varsa göster) */}
        {profile.bio && (
          <View style={styles.section}>
            <Text style={styles.label}>Biyografi</Text>
            <Text style={styles.bioText}>{profile.bio}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 16,
    marginBottom: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: '#333',
  },
  bioText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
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
    marginBottom: 16,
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
});
