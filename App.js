import React from 'react'
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useAuth } from '../src/context/AuthContext'
import { ServicesList } from '../src/components/ServicesList'

export default function App() {
  const { isAuthenticated, user, login, logout } = useAuth()
  const navigation = useNavigation()

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {isAuthenticated ? (
        <View style={styles.userHeader}>
          <Text style={styles.userName}>{user?.name || 'Welcome'}</Text>
          <Text style={styles.userEmail}>{user?.email || ''}</Text>
          <TouchableOpacity onPress={logout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity onPress={() => navigation.navigate('SignIn')} style={styles.loginButton}>
          <Text style={styles.loginText}>Sign In / Sign Up</Text>
        </TouchableOpacity>
      )}
      
      {isAuthenticated && (
        <ServicesList />
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  userHeader: {
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
  },
  loginButton: {
    padding: 20,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    marginTop: 50,
    alignItems: 'center',
  },
  loginText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoutButton: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#e5e7eb',
    borderRadius: 6,
  },
  logoutText: {
    fontSize: 14,
    color: '#333',
  },
})