import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Si vous utilisez Expo

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  screenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  detailText: {
    fontSize: 18,
    color: '#666',
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  idBadge: {
    backgroundColor: '#e0e0e0',
    padding: 8,
    borderRadius: 6,
    marginTop: 10,
  },
  idText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
});

// --- Écrans ---
function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenContainer}>
        <Text style={styles.title}>🏠 Accueil</Text>
        <Text style={styles.detailText}>
          Bienvenue dans l'application de démonstration
        </Text>
        
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Details', { id: 42 })}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Voir les détails</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function DetailsScreen({ route }) {
  const { id } = route.params || {};

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenContainer}>
        <Text style={styles.title}>📄 Détails</Text>
        <Text style={styles.detailText}>
          Cette page affiche les informations détaillées
        </Text>
        
        {id && (
          <View style={styles.idBadge}>
            <Text style={styles.idText}>ID : {id}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenContainer}>
        <Text style={styles.title}>⚙️ Paramètres</Text>
        <Text style={styles.detailText}>
          Gérer vos préférences ici
        </Text>
      </View>
    </SafeAreaView>
  );
}

// --- Navigation par pile ---
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="Accueil" 
        component={HomeScreen}
        options={{ title: 'Accueil' }}
      />
      <Stack.Screen 
        name="Details" 
        component={DetailsScreen}
        options={{ title: 'Détails' }}
      />
    </Stack.Navigator>
  );
}

// --- Navigation par onglets ---
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
          tabBarStyle: {
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
          },
          // Si vous avez des icônes :
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            
            if (route.name === 'Maison') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Paramètres') {
              iconName = focused ? 'settings' : 'settings-outline';
            }
            
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen 
          name="Maison" 
          component={HomeStack}
          options={{
            tabBarLabel: 'Accueil',
          }}
        />
        <Tab.Screen 
          name="Paramètres" 
          component={SettingsScreen}
          options={{
            tabBarLabel: 'Paramètres',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}