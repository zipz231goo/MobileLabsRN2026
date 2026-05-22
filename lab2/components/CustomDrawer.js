import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';

export default function CustomDrawer(props) {

  return (

    <DrawerContentScrollView {...props}>

      <View style={styles.header}>

        <Image
          source={{
            uri: 'https://picsum.photos/100',
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>
          Гірук О. О.
        </Text>

        <Text style={styles.group}>
          ЗІПЗ-23-1
        </Text>

      </View>

      <DrawerItemList {...props} />

    </DrawerContentScrollView>

  );
}

const styles = StyleSheet.create({

  header: {
    padding: 20,
    backgroundColor: '#c8e6c9',
    alignItems: 'center',
    marginBottom: 10,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  group: {
    color: 'gray',
    marginTop: 5,
  },

});