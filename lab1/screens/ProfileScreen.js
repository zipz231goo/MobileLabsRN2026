import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Реєстрація</Text>

      <TextInput placeholder="Ім'я" style={styles.input} />
      <TextInput placeholder="Прізвище" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Пароль" secureTextEntry style={styles.input} />
      <TextInput placeholder="Повторіть пароль" secureTextEntry style={styles.input} />

      <Button title="Зареєструватися" onPress={() => alert('OK')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },

  header: {
    fontSize: 24,
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
});