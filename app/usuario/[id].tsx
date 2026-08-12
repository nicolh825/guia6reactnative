import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type User = {
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
  };
  company: {
    name: string;
  };
};

export default function UsuarioDetalle() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [usuario, setUsuario] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarUsuario = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );

        if (!response.ok) {
          throw new Error('No se encontró el usuario');
        }

        const data: User = await response.json();
        setUsuario(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    cargarUsuario();
  }, [id]);

  if (loading) {
    return (
      <LinearGradient
        colors={['#b892ff', '#ae00ff', '#ff0080']}
        style={styles.center}
      >
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loading}>
          Cargando datos... 👤
        </Text>
      </LinearGradient>
    );
  }

  if (!usuario) {
    return (
      <LinearGradient
        colors={['#b892ff', '#ae00ff', '#ff0080']}
        style={styles.center}
      >
        <Text style={styles.error}>
          No se encontraron los datos 😭
        </Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#b892ff', '#ae00ff', '#ff0080']}
      style={styles.container}
    >
      <Text style={styles.title}>
        👤 {usuario.name}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Usuario</Text>
        <Text style={styles.text}>
          {usuario.username}
        </Text>

        <Text style={styles.label}>📧 Correo</Text>
        <Text style={styles.text}>
          {usuario.email}
        </Text>

        <Text style={styles.label}>📱 Teléfono</Text>
        <Text style={styles.text}>
          {usuario.phone}
        </Text>

        <Text style={styles.label}>🌐 Página web</Text>
        <Text style={styles.text}>
          {usuario.website}
        </Text>

        <Text style={styles.label}>📍 Dirección</Text>
        <Text style={styles.text}>
          {usuario.address.street}, {usuario.address.suite}
        </Text>

        <Text style={styles.label}>🏙️ Ciudad</Text>
        <Text style={styles.text}>
          {usuario.address.city}
        </Text>

        <Text style={styles.label}>🏢 Empresa</Text>
        <Text style={styles.text}>
          {usuario.company.name}
        </Text>
      </View>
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

  loading: {
    color: '#fff',
    fontSize: 17,
    marginTop: 10,
  },

  error: {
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

  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    padding: 20,
  },

  label: {
    color: '#ae00ff',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 12,
  },

  text: {
    color: '#222',
    fontSize: 17,
    marginTop: 4,
  },
});