import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, Button, RefreshControl } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { api } from '../lib/api'

export default function BookingsScreen({ route, navigation }) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const refreshControl = useRef(null)

  useEffect(() => {
    async function loadBookings() {
      try {
        const data = await api.bookings.list()
        setBookings(data)
      } catch (e) {
        console.error('Failed to load bookings:', e)
      } finally {
        setLoading(false)
      }
    }
    loadBookings()
  }, [])

  const handleRefresh = async () => {
    setBookings([])
    loadBookings()
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <ScrollView
      refreshControl={<RefreshControl refreshing={refreshControl.current} onRefresh={handleRefresh} />}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.subtitle}>Manage your bookings</Text>
      </View>
      
      {bookings.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No bookings yet</Text>
          <Button title="Book a Service" onPress={() => navigation.navigate('Services')} />
        </View>
      ) : (
        <View style={styles.bookingsList}>
          {bookings.map((booking) => (
            <View key={booking.id} style={styles.bookingCard}>
              <View style={styles.bookingInfo}>
                <Text style={styles.bookingTitle}>{booking.service?.title || 'Service'}</Text>
                <Text style={styles.bookingDetails}>
                  ${booking.base_price?.toFixed(2)} • {booking.status}
                </Text>
              </View>
              <View style={styles.bookingActions}>
                {booking.status === 'PENDING' && (
                  <Button title="Confirm" color="green" onPress={() => alert('Confirm booking') } />
                )}
                {booking.status === 'CONFIRMED' && (
                  <Button title="Complete" color="blue" onPress={() => alert('Mark complete') } />
                )}
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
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
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#666',
    fontSize: 18,
  },
  bookingsList: {
    gap: 15,
  },
  bookingCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 15,
  },
  bookingInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bookingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  bookingDetails: {
    fontSize: 14,
    color: '#666',
  },
  bookingActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
})