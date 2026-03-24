import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { LargeButton } from '../components/LargeButton';
import { useAppStore } from '../store/useAppStore';
import type { RootStackParamList } from './navigationTypes';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'Growers'>;

export const GrowerListScreen = ({ navigation }: Props) => {
  const growers = useAppStore((s) => s.growers);
  const addGrower = useAppStore((s) => s.addGrower);
  const [name, setName] = useState('');

  const sorted = useMemo(() => [...growers].sort((a, b) => a.name.localeCompare(b.name)), [growers]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Growers</Text>
      <TextInput
        placeholder="New grower name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <LargeButton
        title="Add Grower"
        onPress={() => {
          if (!name.trim()) return;
          addGrower(name);
          setName('');
        }}
      />
      <LargeButton title="Go to Fields" onPress={() => navigation.navigate('Fields')} />

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <LargeButton
            title={item.name}
            onPress={() => navigation.navigate('Fields', { growerId: item.id })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No growers yet.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F4F6F5' },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 12 },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#D4DBD6',
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    fontSize: 16
  },
  list: { paddingTop: 10, paddingBottom: 20 },
  empty: { marginTop: 30, textAlign: 'center', fontSize: 16, color: '#60716A' }
});
