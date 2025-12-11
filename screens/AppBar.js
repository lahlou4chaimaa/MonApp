import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
  SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function AppBar({ 
  title = "Mon Application", 
  showBackButton = false,
  rightIcon = null,
  onRightIconPress = () => {},
  backgroundColor = '#007AFF',
  textColor = '#FFFFFF',
  elevated = true,
  safeArea = true,
  leftContent = null
}) {
  const navigation = useNavigation();
  
  const Wrapper = safeArea ? SafeAreaView : View;

  const handleBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <>
      <StatusBar 
        backgroundColor={backgroundColor} 
        barStyle="light-content" 
      />
      
      <Wrapper style={styles.safeAreaWrapper}>
        <View style={[
          styles.container,
          { backgroundColor },
          elevated && styles.elevated
        ]}>
          
          {/* Section gauche */}
          <View style={styles.leftSection}>
            {showBackButton ? (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={handleBackPress}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="arrow-back" size={24} color={textColor} />
              </TouchableOpacity>
            ) : leftContent ? (
              leftContent
            ) : (
              <TouchableOpacity 
                style={styles.iconButton}
                onPress={() => console.log('Menu pressed')}
              >
                <Ionicons name="menu" size={24} color={textColor} />
              </TouchableOpacity>
            )}
          </View>

          {/* Titre */}
          <View style={styles.titleContainer}>
            <Text 
              style={[styles.title, { color: textColor }]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {title}
            </Text>
          </View>

          {/* Section droite */}
          <View style={styles.rightSection}>
            {rightIcon ? (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={onRightIconPress}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                {typeof rightIcon === 'string' ? (
                  <Ionicons name={rightIcon} size={24} color={textColor} />
                ) : (
                  rightIcon
                )}
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => console.log('Search pressed')}
              >
                <Ionicons name="search" size={22} color={textColor} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Wrapper>
    </>
  );
}

const styles = StyleSheet.create({
  safeAreaWrapper: {
    backgroundColor: '#007AFF',
  },
  container: {
    height: Platform.OS === 'ios' ? 44 : 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  elevated: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  leftSection: {
    flex: 1,
    alignItems: 'flex-start',
  },
  rightSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  titleContainer: {
    flex: 3,
    alignItems: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// Version simplifiée sans Ionicons
export function SimpleAppBar({ 
  title, 
  showBackButton = false, 
  backgroundColor = '#007AFF' 
}) {
  const navigation = useNavigation();

  return (
    <>
      <StatusBar backgroundColor={backgroundColor} barStyle="light-content" />
      <SafeAreaView style={{ backgroundColor }}>
        <View style={[styles.simpleContainer, { backgroundColor }]}>
          {showBackButton && (
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={styles.simpleBackButton}
            >
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.simpleTitle}>{title}</Text>
          {showBackButton && <View style={styles.simpleSpacer} />}
        </View>
      </SafeAreaView>
    </>
  );
}

const simpleStyles = StyleSheet.create({
  simpleContainer: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  simpleTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  simpleBackButton: {
    position: 'absolute',
    left: 16,
    zIndex: 1,
    padding: 8,
  },
  backArrow: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  simpleSpacer: {
    width: 40,
  },
});

// Exemple d'utilisation dans un écran :
/*
export default function HomeScreen() {
  return (
    <View style={{ flex: 1 }}>
      <AppBar 
        title="Accueil"
        rightIcon="notifications"
        onRightIconPress={() => console.log('Notifications')}
      />
      <View style={{ flex: 1 }}>
        {/* Votre contenu *\}
      </View>
    </View>
  );
}

// Ou avec la version simplifiée :
<SimpleAppBar 
  title="Paramètres"
  showBackButton={true}
  backgroundColor="#4CAF50"
/>
*/