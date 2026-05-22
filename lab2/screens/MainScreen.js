import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { useState } from 'react';

import { newsData } from '../data/news';

export default function MainScreen({ navigation }) {

  const [news, setNews] = useState(newsData);

  const [refreshing, setRefreshing] = useState(false);

  const [loadingMore, setLoadingMore] = useState(false);

  // Pull To Refresh
  const onRefresh = () => {

    setRefreshing(true);

    setTimeout(() => {

      const refreshedNews = [
        {
          id: Date.now().toString(),
          title: 'Нова новина',
          date: '08.05.2026',
          description: 'Новина після оновлення',
          image: 'https://picsum.photos/300/200?random',
        },

        ...newsData,
      ];

      setNews(refreshedNews);

      setRefreshing(false);

    }, 1500);
  };

  // Infinite Scroll
  const loadMore = () => {

    if (loadingMore) return;

    setLoadingMore(true);

    setTimeout(() => {

      const moreNews = [
        {
          id: Math.random().toString(),
          title: 'Додаткова новина',
          date: '09.05.2026',
          description: 'Новина після скролу',
          image: 'https://picsum.photos/300/200?extra',
        },

        {
          id: Math.random().toString(),
          title: 'Ще одна новина',
          date: '10.05.2026',
          description: 'Ще більше новин',
          image: 'https://picsum.photos/300/200?extra2',
        },
      ];

      setNews([...news, ...moreNews]);

      setLoadingMore(false);

    }, 1500);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('Details', {
          news: item,
        })
      }
    >

      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <Text style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.date}>
        {item.date}
      </Text>

      <Text style={styles.description}>
        {item.description}
      </Text>

    </TouchableOpacity>
  );

  return (
    <FlatList
      data={news}

      contentContainerStyle={{
        paddingBottom: 80,
      }}

      renderItem={renderItem}

      keyExtractor={(item) => item.id}

      // Header
      ListHeaderComponent={
        <Text style={styles.header}>
          Новини
        </Text>
      }

      // Footer
      ListFooterComponent={
        loadingMore ? (
          <ActivityIndicator
            size="large"
            color="#2e7d32"
            style={{ marginVertical: 20 }}
          />
        ) : (
          <Text style={styles.footer}>
            Кінець списку
          </Text>
        )
      }

      // Separator
      ItemSeparatorComponent={() =>
        <View style={styles.separator} />
      }

      // Pull to refresh
      refreshing={refreshing}
      onRefresh={onRefresh}

      // Infinite scroll
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
    />
  );
}

const styles = StyleSheet.create({

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },

  card: {
    backgroundColor: '#f1f8e9',
    marginHorizontal: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1b5e20',
    marginTop: 10,
  },

  date: {
    color: 'gray',
    marginTop: 5,
  },

  description: {
    marginTop: 10,
    fontSize: 16,
  },

  separator: {
    height: 15,
  },

  footer: {
    textAlign: 'center',
    marginVertical: 20,
    color: 'gray',
  },

});