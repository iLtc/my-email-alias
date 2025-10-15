import { Text, TextInput, View, StyleSheet, Button, Alert } from "react-native";

export default function PresentScreen({ emailAddress, onBack }: { emailAddress: string, onBack: () => void }) {
  return (
    <View style={styles.container}>
      <View style={styles.emailAddressContainer}>
        <Text style={styles.welcomeText}>Hello! My email address is:</Text>
        <Text
          style={styles.emailAddressText}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.5}
        >
          {emailAddress}@iltc.io
        </Text>
      </View>
      <View>
        <Button title="Back" onPress={onBack} />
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
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
  },
  welcomeText: {
    fontSize: 18,
    marginBottom: 20,
  },
  emailAddressText: {
    fontSize: 32,
    fontFamily: 'JetBrainsMono'
  },
});