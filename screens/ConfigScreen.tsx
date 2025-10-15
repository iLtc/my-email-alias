import { Text, TextInput, View, StyleSheet, Button, Alert } from "react-native";
import { useState } from "react";

export default function ConfigScreen({ onSave }: { onSave: (emailAddress: string) => void }) {
  const [emailAddress, setEmailAddress] = useState('');
  const handleSave = () => {
    if (emailAddress.length === 0) {
      Alert.alert('Error', 'Please enter an email address');

      return;
    }

    onSave(emailAddress);
  };

  return (
    <View style={styles.container}>
      <View style={styles.emailAddressContainer}>
        <TextInput
          placeholder="Email Address"
          style={styles.emailAddressInput}
          value={emailAddress}
          onChangeText={setEmailAddress}
          autoCapitalize="none"
          autoCorrect={false}
          autoFocus={true} />
        <Text style={styles.emailAddressText}>@iltc.io</Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Continue" onPress={handleSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  emailAddressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    marginBottom: 20,
  },
  emailAddressInput: {
    flex: 1,
    borderBottomColor: '#000',
    borderBottomWidth: 1,
    padding: 10,
    textAlign: 'right'
  },
  emailAddressText: {
    fontSize: 16,
  },
  buttonContainer: {
    width: '80%',
  },
});