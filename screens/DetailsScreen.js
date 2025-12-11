import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function DetailsScreen({ route }) {
  const navigation = useNavigation();
  const { id, title, description, date } = route.params || {};
  
  // Données supplémentaires pour la démo
  const detailsData = {
    id: id || 'N/A',
    title: title || 'Détails de l\'élément',
    description: description || 'Ceci est une description par défaut pour les détails affichés.',
    date: date || new Date().toLocaleDateString(),
    status: 'Actif',
    category: 'Démonstration',
    priority: 'Moyenne'
  };

  const features = [
    { label: 'Identifiant', value: detailsData.id, icon: '🆔' },
    { label: 'Statut', value: detailsData.status, icon: '📊' },
    { label: 'Catégorie', value: detailsData.category, icon: '📁' },
    { label: 'Priorité', value: detailsData.priority, icon: '⚡' },
    { label: 'Date', value: detailsData.date, icon: '📅' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header avec bouton retour */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>← Retour</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Détails</Text>
        </View>

        <View style={styles.container}>
          {/* Carte principale */}
          <View style={styles.mainCard}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>📄</Text>
            </View>
            
            <Text style={styles.title}>{detailsData.title}</Text>
            
            <Text style={styles.description}>
              {detailsData.description}
            </Text>
          </View>

          {/* Section des détails */}
          <View style={styles.detailsSection}>
            <Text style={styles.sectionTitle}>📋 Informations détaillées</Text>
            
            {features.map((feature, index) => (
              <View key={index} style={styles.detailRow}>
                <View style={styles.detailLabelContainer}>
                  <Text style={styles.featureIcon}>{feature.icon}</Text>
                  <Text style={styles.detailLabel}>{feature.label}</Text>
                </View>
                <Text style={[
                  styles.detailValue,
                  feature.label === 'Identifiant' && styles.idValue
                ]}>
                  {feature.value}
                </Text>
              </View>
            ))}
          </View>

          {/* Actions */}
          <View style={styles.actionsSection}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.editButton]}
              onPress={() => console.log('Éditer')}
              activeOpacity={0.8}
            >
              <Text style={styles.actionButtonText}>✏️ Éditer</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionButton, styles.deleteButton]}
              onPress={() => console.log('Supprimer')}
              activeOpacity={0.8}
            >
              <Text style={styles.actionButtonText}>🗑️ Supprimer</Text>
            </TouchableOpacity>
          </View>

          {/* Notes */}
          <View style={styles.notesCard}>
            <Text style={styles.notesTitle}>💡 Notes</Text>
            <Text style={styles.notesText}>
              Cet écran affiche les détails complets de l'élément sélectionné.
              Toutes les informations sont présentées de manière claire et organisée.
            </Text>
          </View>

          {/* Statistiques (exemple) */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>42</Text>
              <Text style={styles.statLabel}>Vues</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>Jours</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>100%</Text>
              <Text style={styles.statLabel}>Complété</Text>
            </View>
          </View>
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
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '500',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginRight: 40, // Pour compenser le bouton retour
  },
  container: {
    padding: 20,
  },
  mainCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e3f2fd',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  icon: {
    fontSize: 36,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    textAlign: 'center',
  },
  detailsSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  detailLabel: {
    fontSize: 16,
    color: '#666',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  idValue: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  actionsSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  editButton: {
    backgroundColor: '#007AFF',
  },
  deleteButton: {
    backgroundColor: '#ff3b30',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  notesCard: {
    backgroundColor: '#fff8e1',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  notesText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 10,
  },
});