// src/presentation/components/ProfileButton.js

import { useNavigation } from '@react-navigation/native';
import { Image, TouchableOpacity } from 'react-native';
import profileImg from '../../../../../assets/images/avatar.png';
import { styles } from './ProfileButton.styles';

export const ProfileButton = ({ size = 40 }) => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('Main', { 
      screen: 'Profile' 
    });
  };

  return (
    <TouchableOpacity 
      style={[styles.profileButton, { width: size, height: size, borderRadius: size / 2 }]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Image 
        source={profileImg} 
        style={[styles.profileImg, { width: size, height: size, borderRadius: size / 2 }]}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
};