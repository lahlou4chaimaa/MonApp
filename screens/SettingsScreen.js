import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoSave: true,
    wifiOnly: false,
    location: true,
    biometrics: false,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Déconnexion', style: 'destructive', onPress: () => console.log('Déconnexion') }
      ]
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      'Effacer le cache',
      'Voulez-vous vraiment effacer toutes les données en cache ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Effacer', style: 'destructive', onPress: () => console.log('Cache effacé') }
      ]
    );
  };

  const settingsCategories = [
    {
      title: 'Général',
      icon: '⚙️',
      items: [
        {
          id: 'notifications',
          icon: 'notifications',
          label: 'Notifications',
          description: 'Recevoir des notifications push',
          value: settings.notifications,
        },
        {
          id: 'darkMode',
          icon: 'moon',
          label: 'Mode sombre',
          description: 'Activer le thème sombre',
          value: settings.darkMode,
        },
        {
          id: 'autoSave',
          icon: 'save',
          label: 'Sauvegarde automatique',
          description: 'Sauvegarder automatiquement vos modifications',
          value: settings.autoSave,
        },
      ],
    },
    {
      title: 'Confidentialité',
      icon: '🔒',
      items: [
        {
          id: 'location',
          icon: 'location',
          label: 'Localisation',
          description: 'Partager ma position',
          value: settings.location,
        },
        {
          id: 'biometrics',
          icon: 'finger-print',
          label: 'Authentification biométrique',
          description: 'Utiliser Face ID / Touch ID',
          value: settings.biometrics,
        },
      ],
    },
    {
      title: 'Données',
      icon: '💾',
      items: [
        {
          id: 'wifiOnly',
          icon: 'wifi',
          label: 'Wi-Fi uniquement',
          description: 'Télécharger uniquement en Wi-Fi',
          value: settings.wifiOnly,
        },
      ],
    },
  ];

  const accountItems = [
    {
      icon: 'person',
      label: 'Profil',
      onPress: () => console.log('Profil'),
    },
    {
      icon: 'card',
      label: 'Abonnement',
      onPress: () => console.log('Abonnement'),
    },
    {
      icon: 'shield-checkmark',
      label: 'Sécurité',
      onPress: () => console.log('Sécurité'),
    },
  ];

  const supportItems = [
    {
      icon: 'help-circle',
      label: 'Centre d\'aide',
      onPress: () => console.log('Centre d\'aide'),
    },
    {
      icon: 'document-text',
      label: 'Conditions d\'utilisation',
      onPress: () => console.log('Conditions'),
    },
    {
      icon: 'lock-closed',
      label: 'Politique de confidentialité',
      onPress: () => console.log('Confidentialité'),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Utilisateur</Text>
            <Text style={styles.userEmail}>utilisateur@exemple.com</Text>
          </View>
          <TouchableOpacity style={styles.editProfileButton}>
            <Ionicons name="pencil" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>

        {/* Section Compte */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Compte</Text>
          {accountItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons name={item.icon} size={22} color="#666" />
                <Text style={styles.menuItemLabel}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sections de paramètres */}
        {settingsCategories.map((category, categoryIndex) => (
          <View key={categoryIndex} style={styles.section}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={styles.sectionTitle}>{category.title}</Text>
            </View>
            
            {category.items.map((item) => (
              <View key={item.id} style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name={item.icon} size={22} color="#666" style={styles.settingIcon} />
                  <View style={styles.settingText}>
                    <Text style={styles.settingLabel}>{item.label}</Text>
                    <Text style={styles.settingDescription}>{item.description}</Text>
                  </View>
                </View>
                <Switch
                  value={settings[item.id]}
                  onValueChange={() => toggleSetting(item.id)}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={settings[item.id] ? '#007AFF' : '#f4f3f4'}
                />
              </View>
            ))}
          </View>
        ))}

        {/* Section Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          {supportItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons name={item.icon} size={22} color="#666" />
                <Text style={styles.menuItemLabel}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={handleClearCache}
            activeOpacity={0.8}
          >
            <Ionicons name="trash" size={20} color="#ff3b30" />
            <Text style={[styles.actionButtonText, { color: '#ff3b30' }]}>
              Effacer le cache
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, styles.logoutButton]}
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <Ionicons name="log-out" size={20} color="#ff3b30" />
            <Text style={[styles.actionButtonText, { color: '#ff3b30' }]}>
              Déconnexion
            </Text>
          </TouchableOpacity>
        </View>

        {/* Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
          <Text style={styles.copyrightText}>© 2024 MonApp. Tous droits réservés.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    marginBottom: 16,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e3f2fd',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarEmoji: {
    fontSize: 30,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  editProfileButton: {
    padding: 8,
  },
  section: {
    backgroundColor: 'white',
    marginBottom: 16,
    paddingVertical: 8,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemLabel: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
  },
  actionsSection: {
    backgroundColor: 'white',
    marginTop: 8,
    marginBottom: 24,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  logoutButton: {
    borderBottomWidth: 0,
  },
  actionButtonText: {
    fontSize: 16,
    marginLeft: 12,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  versionText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  },
  copyrightText: {
    fontSize: 12,
    color: '#999',
  },
});