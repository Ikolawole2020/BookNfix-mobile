import React, { useState } from 'react'
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native'
import { useNavigation } from '@react-navigation/native'

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigationUse = useNavigation()

  const handleRegister = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/v1/auth/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('token', data.token)
        Alert.alert('Success', 'Account created successfully!')
        navigationUse.replace('Home')
      } else {
        Alert.alert('Error', data.error || 'Registration failed')
      }
    } catch (error) {
      Alert.alert('Error', 'Network error')
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>BooknFix</Text>
        <Text style={styles.subtitle}>Sign Up</Text>
      </View>
      
      <View style={styles.form}>
        <TextInput
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email"
          autoCapitalize="none"
          style={styles.input}
          autoCompleteType="email"
        />
        
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          autoCompleteType="password"
        />
        
        <Button title="Create Account" onPress={handleRegister} style={styles.button} />
      </View>
      
      <View style={styles.links}>
        <Text style={styles.linkText}>
          Already have an account?{' '}
          <Text style={styles.linkText} onPress={() => navigation.navigate('SignIn')}>
            Sign In
          </Text>
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  form: {
    width: '100%',
    maxWidth: 350,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    width: '100%',
  },
  button: {
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  links: {
    marginTop: 20,
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
  },
  linkText: {
    color: '#3b82f6',
  },
})