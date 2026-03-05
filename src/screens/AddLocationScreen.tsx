import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, SegmentedButtons, ActivityIndicator } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../theme/theme';
import { useLocation } from '../context/LocationContext';

interface AddLocationScreenProps {
  navigation?: any;
  onLocationAdded?: () => void;
}

export default function AddLocationScreen({ navigation, onLocationAdded }: AddLocationScreenProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState('3');
  const [loading, setLoading] = useState(false);
  const { addLocation } = useLocation();

  const handleAddLocation = async () => {
    if (!name.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const ratingNum = parseInt(rating, 10);
    if (ratingNum < 1 || ratingNum > 5) {
      Alert.alert('Error', 'Rating must be between 1 and 5');
      return;
    }

    setLoading(true);
    try {
      await addLocation({
        name: name.trim(),
        description: description.trim(),
        rating: ratingNum,
      });
      
      // Show success and navigate back
      Alert.alert('Success', 'Location added successfully!', [
        {
          text: 'OK',
          onPress: () => {
            setName('');
            setDescription('');
            setRating('3');
            onLocationAdded?.();
            // Navigate back to location list
            navigation?.goBack();
          },
        },
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to add location');
      console.error('Add location error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text variant="headlineSmall" style={styles.title}>
          Add New Location
        </Text>

        <Text variant="labelMedium" style={styles.label}>
          Location Name
        </Text>
        <TextInput
          label="e.g., New York"
          value={name}
          onChangeText={setName}
          style={styles.input}
          mode="outlined"
          placeholder="Enter location name"
          outlineColor={colors.outline}
          activeOutlineColor={colors.primary}
        />

        <Text variant="labelMedium" style={styles.label}>
          Description
        </Text>
        <TextInput
          label="Describe this location"
          value={description}
          onChangeText={setDescription}
          style={[styles.input, styles.descriptionInput]}
          mode="outlined"
          multiline
          numberOfLines={4}
          placeholder="Enter a detailed description"
          outlineColor={colors.outline}
          activeOutlineColor={colors.primary}
        />

        <Text variant="labelMedium" style={styles.label}>
          Rating (1-5 stars)
        </Text>
        <SegmentedButtons
          value={rating}
          onValueChange={setRating}
          buttons={[
            { value: '1', label: '1' },
            { value: '2', label: '2' },
            { value: '3', label: '3' },
            { value: '4', label: '4' },
            { value: '5', label: '5' },
          ]}
          style={styles.ratingButtons}
        />

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
        ) : (
          <Button
            mode="contained"
            onPress={handleAddLocation}
            style={styles.button}
            buttonColor={colors.primary}
            labelStyle={{ color: '#FFFFFF', fontSize: 16 }}
          >
            Add Location
          </Button>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
  },
  card: {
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
    marginBottom: 20,
  },
  label: {
    color: colors.onSurface,
    marginTop: 12,
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    marginBottom: 12,
    backgroundColor: colors.surface,
  },
  descriptionInput: {
    height: 120,
    textAlignVertical: 'top',
  },
  ratingButtons: {
    marginBottom: 20,
    marginTop: 8,
  },
  button: {
    marginTop: 20,
    paddingVertical: 10,
  },
  loader: {
    marginTop: 20,
  },
});
