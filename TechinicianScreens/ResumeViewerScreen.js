import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { HeaderBackButton } from '@react-navigation/elements';

const ResumeViewerScreen = ({ route, navigation }) => {
  const { resumeUrl } = route.params;

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: (props) => (
        <HeaderBackButton
          {...props}
          onPress={() => navigation.goBack()}
        />
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <WebView 
        source={{ uri: `https://docs.google.com/gview?embedded=true&url=${resumeUrl}` }}
        style={styles.webview}
        startInLoadingState={true}
        scalesPageToFit={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});

export default ResumeViewerScreen;