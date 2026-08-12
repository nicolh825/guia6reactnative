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

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsersData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );

      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor');
      }

      const data: User[] = await response.json();

      // Cambiar nombres y correos
      const usuariosPersonalizados: User[] = data.map((user, index) => ({
        ...user,

        name:
          [
            'Nicol',
            'Laura',
            'Juan',
            'Camila',
            'Andrés',
            'Sofía',
            'Mateo',
            'Valentina',
            'Daniel',
            'Mariana',
          ][index] ?? `Usuario ${index + 1}`,

        email:
          [
            'nicol@gmail.com',
            'laura@gmail.com',
            'juan@gmail.com',
            'camila@gmail.com',
            'andres@gmail.com',
            'sofia@gmail.com',
            'mateo@gmail.com',
            'valentina@gmail.com',
            'daniel@gmail.com',
            'mariana@gmail.com',
          ][index] ?? `usuario${index + 1}@gmail.com`,
      }));

      setUsers(usuariosPersonalizados);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocurrió un error desconocido');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsersData();
  }, []);

  // Cargando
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

  // Error
  if (error) {
    return (
      <LinearGradient
        colors={['#b892ff', '#ae00ff', '#ff0080']}
        style={styles.center}
      >
        <Text style={styles.errorText}>
          Ups! Ha ocurrido un fallo: {error}
        </Text>
      </LinearGradient>
    );
  }

  // Lista de usuarios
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
    marginBottom: 20,
    color: '#fff',
  },

  userCard: {
    padding: 15,
    marginBottom: 10,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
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
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 20,
  },
});