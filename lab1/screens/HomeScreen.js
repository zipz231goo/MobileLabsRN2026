import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Новини</Text>

      <View style={styles.card}>
        <Image source={{ uri: 'https://picsum.photos/300' }} style={styles.image} />
        <Text style={styles.title}>Новина 1</Text>
        <Text style={styles.date}>01.05.2026</Text>
        <Text>Короткий опис новини...</Text>
      </View>

      <View style={styles.card}>
        <Image source={{ uri: 'https://picsum.photos/301' }} style={styles.image} />
        <Text style={styles.title}>Новина 2</Text>
        <Text style={styles.date}>02.05.2026</Text>
        <Text>Ще один опис новини...</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },

  header: {
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 15,
  },

  card: {
    marginBottom: 15,
    backgroundColor: '#f2f2f2',
    padding: 10,
    borderRadius: 10,
  },

  image: {
    width: '100%',
    height: 150,
    marginBottom: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  date: {
    fontSize: 12,
    color: 'gray',
    marginBottom: 5,
  },
});