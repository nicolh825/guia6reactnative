import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#ff0000', '#227950', '#020001']}
      style={styles.container}
    >
      <Image
        source={require('@/assets/images/cristiano.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>
        ¡Bienvenido!
      </Text>

      <Text style={styles.subtitle}>
        Bienvenido a nuestra aplicación
      </Text>

      <Text style={styles.description}>
        En la siguiente pestaña podrás consultar la lista de usuarios
        obtenida desde una API.
      </Text>

      <Link href="/(tabs)/explore" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            VER USUARIOS
          </Text>
        </Pressable>
      </Link>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  logo: {
    width: 200,
    height: 400,
    marginBottom: 40,
    borderRadius: 70,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#fff',
  },

  subtitle: {
    fontSize: 20,
    marginBottom: 15,
    color: '#fff',
  },

  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#fff',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 10,
    minWidth: 180,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ae00ff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});