import { StyleSheet, View } from 'react-native';
import ResourceCard from './src/components/ResourceCard';
import type { Resource } from './src/types';

const resource: Resource = {
  id: 2,
  title: 'Растрова корекція кольору',
  minutes: 20,
};

export default function App() {
  return (
    <View style={styles.container}>
      <ResourceCard resource={resource} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
