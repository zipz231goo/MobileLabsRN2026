import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

export default function DetailsScreen({ route }) {

  const { news } = route.params;

  return (
    <View style={styles.container}>

      <Image
        source={{ uri: news.image }}
        style={styles.image}
      />

      <Text style={styles.title}>
        {news.title}
      </Text>

      <Text style={styles.date}>
        {news.date}
      </Text>

      <Text style={styles.description}>
        {news.description}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  image: {
    width: '100%',
    height: 250,
    borderRadius: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
  },

  date: {
    color: 'gray',
    marginTop: 10,
  },

  description: {
    marginTop: 15,
    fontSize: 18,
  },
});