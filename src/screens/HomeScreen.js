import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, Button } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { api } from '../lib/api'

export default function HomeScreen({ navigation }) {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await api.services.list()
        setServices(data)
      } catch (e) {
        console.error('Failed to load services:', e)
      } finally {
        setLoading(false)
      }
    }
    loadServices()
  }, [])

  const handleBookService = (serviceId) => {
    // Navigate to booking screen or create booking
    Alert.alert('Book Service', `Booking service ID: ${serviceId}`)
  }

  if (loading) {
    return (
      <Center>
        <ActivityIndicator size="large" />
      </Center>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>{navigation.getParam('name', 'User')}</Text>
      </View>
      
      <View style={services.length === 0 ? styles.emptyState : styles.servicesGrid}>
        {services.map((service) => (
          <View
            key={service.id}
            style={styles.serviceCard}
            onPress={() => handleBookService(service.id)}
          >
            <Text style={styles.serviceTitle}>{service.title}</Text>
            <Text style={styles.servicePrice}>${service.base_price.toFixed(2)}</Text>
            <Text style={styles.serviceDesc}>{service.description || 'No description'}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyStateText: {
    color: '#666',
    fontSize: 18,
  },
  servicesGrid: {
    gap: 15,
  },
  serviceCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  servicePrice: {
    fontSize: 16,
    color: '#3b82f6',
    marginBottom: 4,
  },
  serviceDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
})