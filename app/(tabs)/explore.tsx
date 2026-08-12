import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type User = {
  id: number;
  name: string;
  email: string;
};

const nombres = [
  'Nicol Herrera',
  'Lucas Herrera',
  'Chaira Rodríguez',
  'El mono Gonzales',
  'Andrés Camargo',
  'Sofía Catro',
  'Cristiano Ronaldo',
  'Valentina Ramirez',
  'Daniel Santos',
  'Mathias Bernal',
];

const correos = [
  'nicolh825@gmail.com',
  'luquitas09@gmail.com',
  'chairita11@gmail.com',
  'elmonolindo@gmail.com',
  'andres9087@gmail.com',
  'sofiacc56@gmail.com',
  'cr7@gmail.com',
  'valenram20@gmail.com',
  'danielsts6@gmail.com',
  'mathy098@gmail.com',
];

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

        const usuariosPersonalizados = data.map((user, index) => ({
          id: user.id,
          name: nombres[index] ?? `Usuario ${index + 1}`,
          email: correos[index] ?? `usuario${index + 1}@gmail.com`,
        }));

        setUsers(usuariosPersonalizados);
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
        colors={['#ff0000', '#299741', '#000000']}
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
        colors={['#0f9b16', '#010002', '#ff0000']}
        style={styles.center}
      >
        <Text style={styles.errorText}>{error}</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#ff0000', '#2fa564', '#000000']}
      style={styles.container}
    >
      <Text style={styles.title}>
        👥 Lista de Usuarios
      </Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text style={styles.userName}>
              {item.name}
            </Text>

            <Text style={styles.userEmail}>
              {item.email}
            </Text>
          </View>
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

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },

  userCard: {
    padding: 15,
    marginBottom: 10,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },

  userName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
  },

  userEmail: {
    fontSize: 14,
    marginTop: 5,
    color: '#555',
  },

  loadingText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 16,
  },

  errorText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});