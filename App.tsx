import { useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";

import ConfigScreen from "./screens/ConfigScreen";
import PresentScreen from "./screens/PresentScreen";

export default function App() {
  const [emailAddress, setEmailAddress] = useState('');
  const [fontsLoaded] = useFonts({
    'Inconsolata': require('./assets/fonts/Inconsolata-Regular.ttf'),
    'JetBrainsMono': require('./assets/fonts/JetBrainsMono-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  const saveEmailAddress = (emailAddress: string) => {
    setEmailAddress(emailAddress.trim());
  };

  const clearEmailAddress = () => {
    setEmailAddress('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {emailAddress.length > 0 ?
        <PresentScreen emailAddress={emailAddress} onBack={clearEmailAddress} /> :
        <ConfigScreen onSave={saveEmailAddress} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});