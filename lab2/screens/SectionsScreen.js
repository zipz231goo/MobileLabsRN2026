import {
  View,
  Text,
  SectionList,
  StyleSheet,
} from 'react-native';

import { sectionsData } from '../data/sections';

export default function SectionsScreen() {

  return (

    <SectionList

      sections={sectionsData}

      keyExtractor={(item) => item.id}

      renderItem={({ item }) => (
        <View style={styles.item}>

          <Text style={styles.itemText}>
            {item.title}
          </Text>

        </View>
      )}

      renderSectionHeader={({ section }) => (

        <View style={styles.header}>

          <Text style={styles.headerText}>
            {section.title}
          </Text>

        </View>
      )}

      ListFooterComponent={
        <Text style={styles.footer}>
          Кінець секцій
        </Text>
      }

      contentContainerStyle={{
        paddingBottom: 80,
      }}

    />

  );
}

const styles = StyleSheet.create({

  header: {
    backgroundColor: '#81c784',
    padding: 10,
  },

  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  item: {
    backgroundColor: '#f1f8e9',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },

  itemText: {
    fontSize: 18,
  },

  footer: {
    textAlign: 'center',
    marginVertical: 20,
    color: 'gray',
  },

});