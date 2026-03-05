import React, { useState } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator, ScrollView } from 'react-native';
import { Text, TextInput, Button, Card, Avatar } from 'react-native-paper';
import { colors } from '../theme/theme';

interface Country {
  name: {
    common: string;
    official: string;
  };
  flags: {
    svg: string;
    png: string;
  };
  capital?: string[];
  region: string;
  population: number;
}

export default function CountrySearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const response = await fetch(
        `https://restcountries.com/v3.1/name/${encodeURIComponent(searchQuery)}`
      );
      if (response.ok) {
        const data = await response.json();
        setResults(data);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error('Error fetching countries:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const renderCountry = ({ item }: { item: Country }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.countryContent}>
          <Avatar.Image
            size={60}
            source={{ uri: item.flags.png }}
            style={styles.flag}
          />
          <View style={styles.info}>
            <Text variant="titleSmall" style={styles.countryName}>
              {item.name.common}
            </Text>
            <Text variant="bodySmall" style={styles.countryDetails}>
              {item.region}
            </Text>
            {item.capital && (
              <Text variant="bodySmall" style={styles.countryDetails}>
                Capital: {item.capital[0]}
              </Text>
            )}
            <Text variant="bodySmall" style={styles.countryDetails}>
              Population: {item.population.toLocaleString()}
            </Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          label="Search countries..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
          mode="outlined"
          outlineColor={colors.outline}
          activeOutlineColor={colors.primary}
          onSubmitEditing={handleSearch}
        />
        <Button
          mode="contained"
          onPress={handleSearch}
          style={styles.searchButton}
          buttonColor={colors.primary}
          labelStyle={{ color: '#FFFFFF' }}
        >
          Search
        </Button>
      </View>

      {loading ? (
        <View style={styles.centeredLoader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : searched && results.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text variant="bodyMedium" style={styles.emptyText}>
            No countries found
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          renderItem={renderCountry}
          keyExtractor={item => item.name.common}
          contentContainerStyle={styles.list}
          scrollEnabled
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.outline,
  },
  searchInput: {
    marginBottom: 12,
    backgroundColor: colors.surface,
  },
  searchButton: {
    paddingVertical: 8,
  },
  list: {
    padding: 12,
  },
  card: {
    marginBottom: 12,
    backgroundColor: colors.surface,
  },
  countryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    marginRight: 12,
    backgroundColor: colors.outline,
  },
  info: {
    flex: 1,
  },
  countryName: {
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 4,
  },
  countryDetails: {
    color: colors.onSurface,
    marginBottom: 2,
  },
  centeredLoader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyText: {
    color: colors.onSurface,
    textAlign: 'center',
  },
});
