/**
 * Ana Uygulama Bileşeni
 * 
 * Bu dosya, uygulamanın giriş noktasıdır ve React Navigation kullanarak
 * ekranlar arası geçişi yönetir. Stack Navigator yapısı ile iki ekran
 * arasında navigasyon sağlanır:
 * - ProfilesListScreen: Profil listesi ekranı
 * - ProfileDetailScreen: Profil detay ekranı
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfilesListScreen from './screens/ProfilesListScreen';
import ProfileDetailScreen from './screens/ProfileDetailScreen';

// Stack Navigator oluşturuluyor
const Stack = createNativeStackNavigator();

/**
 * Ana App Bileşeni
 * NavigationContainer ile tüm navigasyon yapısını sarmalıyor
 */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Profil listesi ekranı - Ana ekran */}
        <Stack.Screen
          name="Profiles"
          component={ProfilesListScreen}
          options={{ title: 'Profiller' }}
        />
        {/* Profil detay ekranı - İkinci ekran */}
        <Stack.Screen
          name="ProfileDetail"
          component={ProfileDetailScreen}
          options={{ title: 'Profil Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Geliştirme ortamında API base URL'ini konsola yazdır (debug için)
console.log('BASE:', process.env.EXPO_PUBLIC_API_BASE_URL);

