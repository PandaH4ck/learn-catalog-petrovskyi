import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Resource } from '../types';

type ResourceCardProps = {
  resource: Resource;
  isFavorite: boolean;
  onToggle: () => void;
  onOpen: () => void;
};

export default function ResourceCard(props: ResourceCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{props.resource.title}</Text>
      <Text style={styles.meta}>
        ID: {props.resource.id} · {props.resource.minutes} хв
      </Text>
      <Text style={props.isFavorite ? styles.statusActive : styles.statusIdle}>
        {props.isFavorite ? 'В обраному' : 'Не в обраному'}
      </Text>
      <View style={styles.actions}>
        <Pressable
          onPress={props.onToggle}
          style={styles.button}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            {props.isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
          </Text>
        </Pressable>
        <Pressable
          onPress={props.onOpen}
          style={styles.secondaryButton}
          accessibilityRole="button"
        >
          <Text style={styles.secondaryButtonText}>Відкрити деталі</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  meta: {
    fontSize: 16,
    color: '#4B5563',
  },
  statusIdle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 8,
  },
  statusActive: {
    fontSize: 15,
    fontWeight: '600',
    color: '#D97706',
    marginTop: 8,
  },
  actions: {
    marginTop: 12,
    gap: 8,
  },
  button: {
    backgroundColor: '#6D28D9',
    padding: 12,
    minHeight: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#EDE9FE',
    padding: 12,
    minHeight: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#4C1D95',
    fontSize: 16,
    fontWeight: '600',
  },
});
