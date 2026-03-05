import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from './AuthContext';

export interface Location {
  id: string;
  name: string;
  description: string;
  rating: number;
  userId?: string;
  createdAt?: string;
}

interface LocationContextType {
  locations: Location[];
  loading: boolean;
  addLocation: (location: Omit<Location, 'id'>) => Promise<void>;
  fetchLocations: () => Promise<void>;
  deleteLocation: (id: string) => Promise<void>;
  updateLocation: (id: string, location: Partial<Location>) => Promise<void>;
  lastViewedLocation: Location | null;
  setLastViewedLocation: (location: Location) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastViewedLocation, setLastViewedLocation] = useState<Location | null>(null);
  const { username } = useAuth();

  // Fetch locations when username changes
  useEffect(() => {
    if (username) {
      fetchLocations();
    }
  }, [username]);

  const fetchLocations = async () => {
    setLoading(true);
    try {
      if (username) {
        const q = query(
          collection(db, 'locations'),
          where('userId', '==', username)
        );
        const snapshot = await getDocs(q);
        const fetchedLocations = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Location[];
        setLocations(fetchedLocations);
      }
    } catch (error) {
      // If Firestore fails, try AsyncStorage
      try {
        const storedLocations = await AsyncStorage.getItem(`locations_${username}`);
        if (storedLocations) {
          setLocations(JSON.parse(storedLocations));
        }
      } catch (e) {
        // Silent fail
      }
    } finally {
      setLoading(false);
    }
  };

  const addLocation = async (location: Omit<Location, 'id'>) => {
    try {
      const newLocation = {
        ...location,
        userId: username,
        createdAt: new Date().toISOString()
      };

      // Try Firebase first
      try {
        const docRef = await addDoc(collection(db, 'locations'), newLocation);
        const locationWithId = { id: docRef.id, ...newLocation } as Location;
        setLocations([...locations, locationWithId]);
        await AsyncStorage.setItem(`locations_${username}`, JSON.stringify([...locations, locationWithId]));
        return;
      } catch (firebaseError: any) {
        console.error('Firebase error:', firebaseError.message);
        // Continue to AsyncStorage fallback
      }

      // Fallback to AsyncStorage
      console.log('Using AsyncStorage fallback');
      const newLocationWithLocalId = {
        id: `local_${Date.now()}`,
        ...newLocation
      } as Location;
      const updated = [...locations, newLocationWithLocalId];
      setLocations(updated);
      await AsyncStorage.setItem(`locations_${username}`, JSON.stringify(updated));
    } catch (error: any) {
      console.error('Error adding location:', error);
      throw new Error(error.message || 'Failed to add location');
    }
  };

  const deleteLocation = async (id: string) => {
    try {
      // Delete from Firestore
      await deleteDoc(doc(db, 'locations', id));
      const updated = locations.filter(loc => loc.id !== id);
      setLocations(updated);
      await AsyncStorage.setItem(`locations_${username}`, JSON.stringify(updated));
    } catch (error) {
      console.error('Error deleting location:', error);
    }
  };

  const updateLocation = async (id: string, locationData: Partial<Location>) => {
    try {
      // Update in Firestore
      await updateDoc(doc(db, 'locations', id), locationData);
      const updated = locations.map(loc => 
        loc.id === id ? { ...loc, ...locationData } : loc
      );
      setLocations(updated);
      await AsyncStorage.setItem(`locations_${username}`, JSON.stringify(updated));
    } catch (error) {
      console.error('Error updating location:', error);
    }
  };

  return (
    <LocationContext.Provider value={{
      locations,
      loading,
      addLocation,
      fetchLocations,
      deleteLocation,
      updateLocation,
      lastViewedLocation,
      setLastViewedLocation
    }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within LocationProvider');
  }
  return context;
}
