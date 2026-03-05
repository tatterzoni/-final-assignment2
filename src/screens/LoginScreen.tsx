import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, TextInput, Button, ActivityIndicator } from 'react-native-paper';
import { colors } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

// Predefined demo credentials
const DEMO_EMAIL = 'mikki@demo.com';
const DEMO_PASSWORD = 'minni';
const DEMO_USERNAME = 'mikki';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (isSignUp && !username) {
      Alert.alert('Error', 'Username is required for registration');
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        await register(email, password, username);
        Alert.alert('Success', 'Account created successfully!');
        setIsSignUp(false);
        setEmail('');
        setPassword('');
        setUsername('');
      } else {
        await login(email, password);
        onLoginSuccess();
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleMode = () => {
    setIsSignUp(!isSignUp);
    setEmail('');
    setPassword('');
    setUsername('');
  };

  const useDemoAccount = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setIsSignUp(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text variant="headlineMedium" style={styles.title}>
          {isSignUp ? 'Create Account' : 'Location Explorer'}
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          {isSignUp ? 'Sign up to get started' : 'Sign in to your account'}
        </Text>

        {isSignUp && (
          <TextInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
            mode="outlined"
            outlineColor={colors.outline}
            activeOutlineColor={colors.primary}
          />
        )}

        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
          outlineColor={colors.outline}
          activeOutlineColor={colors.primary}
        />

        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          mode="outlined"
          secureTextEntry
          outlineColor={colors.outline}
          activeOutlineColor={colors.primary}
        />

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
        ) : (
          <>
            <Button
              mode="contained"
              onPress={handleSubmit}
              style={styles.button}
              buttonColor={colors.primary}
              labelStyle={{ color: '#FFFFFF' }}
            >
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </Button>

            <Button
              mode="text"
              onPress={handleToggleMode}
              style={styles.toggleButton}
              labelStyle={{ color: colors.primary }}
            >
              {isSignUp
                ? 'Already have an account? Sign In'
                : "Don't have an account? Sign Up"}
            </Button>

            <Button
              mode="outlined"
              onPress={useDemoAccount}
              style={styles.demoButton}
              buttonColor={colors.tertiary}
              labelStyle={{ color: colors.primary }}
            >
              Use Demo Account (mikki)
            </Button>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    color: colors.primary,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.onSurface,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
    backgroundColor: colors.surface,
  },
  button: {
    marginTop: 20,
    marginBottom: 12,
    paddingVertical: 8,
  },
  toggleButton: {
    marginTop: 8,
  },
  demoButton: {
    marginTop: 16,
    borderColor: colors.primary,
  },
  loader: {
    marginTop: 20,
  },
});
