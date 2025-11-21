// App.js (Archivo principal)
// App.js
import { NavigationContainer } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback } from 'react';
import { AppNavigator } from './src/presentation/navigation/AppNavigator';

// Importamos hook de fuentes
import { Montez_400Regular, useFonts as useMontez } from '@expo-google-fonts/montez';
import { Montserrat_500Medium, useFonts as useMontserrat } from '@expo-google-fonts/montserrat';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoadedMontez] = useMontez({ Montez_400Regular });
  const [fontsLoadedMontserrat] = useMontserrat({ Montserrat_500Medium });
  const appIsReady = fontsLoadedMontez && fontsLoadedMontserrat;

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null; // esperamos a que carguen las fuentes
  }

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer onReady={onLayoutRootView}>
        <AppNavigator />
      </NavigationContainer>
    </>
  );
}
