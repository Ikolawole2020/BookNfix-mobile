import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, Button } from 'react-native'
import { api } from '../lib/api'

export default function ServicesScreen({ route, navigation }) {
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

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Services</Text>
        <Text style={styles.subtitle}> Browse available services</Text>
      </View>
      
      <View style={styles.servicesGrid}>
        {services.map((service) => (
          <View key={service.id} style={styles.serviceCard} onPress={() => alert(`Book ${service.title}`)}>
            <Text style={styles.serviceTitle}>{service.title}</Text>
            <Text style={styles.servicePrice}>${service.base_price?.toFixed(2)}</Text>
            <Text style={styles.serviceDesc}>{service.description || 'No description'}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  servicesGrid: {
    gap: 15,
    padding: 20,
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
    width: '100%',
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  servicePrice: {
    fontSize: 16,
    color: '#3b82f6',
    marginBottom: 4,
  },
  serviceDesc: {
    fontSize: 14,
    color: '#666',
  },
})