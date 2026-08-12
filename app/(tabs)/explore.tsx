import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';

type User = {
  id: number;
  name: string;
  email: string;
};

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
          throw new Error('Error al obtener los usuarios');
        }

        const data: User[] = await response.json();

        setUsers(data);
      } catch (err) {
        setError('No se pudieron cargar los usuarios');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <LinearGradient
        colors={['#b892ff', '#ae00ff', '#ff0080']}
        style={styles.center}
      >
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>
          Cargando usuarios...
        </Text>
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient
        colors={['#b892ff', '#ae00ff', '#ff0080']}
        style={styles.center}
      >
        <Text style={styles.errorText}>{error}</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#b892ff', '#ae00ff', '#ff0080']}
      style={styles.container}
    >
      <Text style={styles.title}>
        👥 Lista de Usuarios
      </Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.userCard,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push(`/usuario/${item.id}` as any)}
          >
            <Text style={styles.userName}>
              {item.name}
            </Text>

            <Text style={styles.userEmail}>
              📧 {item.email}
            </Text>

            <Text style={styles.buttonText}>
              Ver datos →
            </Text>
          </Pressable>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 10,
  },

  errorText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  userCard: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },

  pressed: {
    opacity: 0.7,
  },

  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4b0082',
    marginBottom: 7,
  },

  userEmail: {
    fontSize: 15,
    color: '#444',
    marginBottom: 12,
  },

  buttonText: {
    color: '#ae00ff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});