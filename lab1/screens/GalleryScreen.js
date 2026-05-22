import { View, Image, StyleSheet } from 'react-native';

export default function GalleryScreen() {
  return (
    <View style={styles.container}>
      <Image source={{ uri: 'https://picsum.photos/200' }} style={styles.img} />
      <Image source={{ uri: 'https://picsum.photos/201' }} style={styles.img} />
      <Image source={{ uri: 'https://picsum.photos/202' }} style={styles.img} />
      <Image source={{ uri: 'https://picsum.photos/203' }} style={styles.img} />
      <Image source={{ uri: 'https://picsum.photos/200' }} style={styles.img} />
      <Image source={{ uri: 'https://picsum.photos/201' }} style={styles.img} />
      <Image source={{ uri: 'https://picsum.photos/202' }} style={styles.img} />
      <Image source={{ uri: 'https://picsum.photos/203' }} style={styles.img} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  img: {
    width: '50%',
    height: 150,
  },
});