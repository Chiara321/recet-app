// src/presentation/screens/SplashScreen.js

import { useNavigation } from '@react-navigation/native';
import { ImageBackground, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './SplashScreen.styles';

export default function SplashScreen() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('../../../../assets/images/splashBg.jpg')} 
      style={styles.background}
    >
      <View style={styles.overlay}>
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => navigation.navigate('Main')}
        >
          <Text style={styles.buttonText}>Comenzar</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

