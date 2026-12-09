import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { Resource } from '../types';

type ResourceDetailsProps = {
  resource: Resource;
  savedNote: string;
  onSave: (text: string) => void;
  onBack: () => void;
};

export default function ResourceDetails(props: ResourceDetailsProps) {
  const [draft, setDraft] = useState(props.savedNote);
  const [message, setMessage] = useState('');

  function handleSave() {
    const cleaned = draft.trim();
    if (cleaned.length === 0) {
      setMessage('Поле примітки не може бути порожнім.');
      return;
    }
    if (cleaned.length > 120) {
      setMessage('Довжина примітки не повинна перевищувати 120 символів.');
      return;
    }
    props.onSave(cleaned);
    setDraft(cleaned);
    setMessage('Примітку збережено в пам’яті до перезапуску.');
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable
        onPress={props.onBack}
        style={styles.backButton}
        accessibilityRole="button"
      >
        <Text style={styles.backButtonText}>До каталогу</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>{props.resource.title}</Text>
        <Text style={styles.meta}>
          ID: {props.resource.id} · {props.resource.minutes} хв
        </Text>
      </View>

      <Text style={styles.label}>Власна примітка (1–120 символів)</Text>
      <TextInput
        value={draft}
        onChangeText={text => {
          setDraft(text);
          setMessage('');
        }}
        multiline
        accessibilityLabel="Власна примітка"
        placeholder="Запишіть ідею або налаштування сцени..."
        style={styles.input}
      />

      <Pressable
        onPress={handleSave}
        style={styles.saveButton}
        accessibilityRole="button"
      >
        <Text style={styles.saveButtonText}>Зберегти примітку</Text>
      </Pressable>

      {message ? (
        <Text style={styles.message} accessibilityLiveRegion="polite">
          {message}
        </Text>
      ) : null}

      <View style={styles.savedBox}>
        <Text style={styles.savedLabel}>Збережена примітка:</Text>
        <Text style={styles.savedText}>
          {props.savedNote || 'Ще немає примітки'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 32,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
    marginBottom: 16,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4C1D95',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDD6FE',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
  },
  meta: {
    fontSize: 16,
    color: '#4B5563',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C4B5FD',
    borderRadius: 10,
    padding: 12,
    minHeight: 100,
    fontSize: 16,
    color: '#1F2937',
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  saveButton: {
    backgroundColor: '#6D28D9',
    padding: 12,
    minHeight: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  message: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: '600',
    color: '#D97706',
  },
  savedBox: {
    marginTop: 18,
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  savedLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  savedText: {
    fontSize: 16,
    color: '#1F2937',
  },
});
