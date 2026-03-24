import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { LargeButton } from '../components/LargeButton';
import { useAppStore } from '../store/useAppStore';
import type { RootStackParamList } from './navigationTypes';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'Fields'>;

export const FieldListScreen = ({ navigation, route }: Props) => {
  const growers = useAppStore((s) => s.growers);
  const fields = useAppStore((s) => s.fields);
  const boundaries = useAppStore((s) => s.boundaries);
  const addField = useAppStore((s) => s.addField);

  const [selectedGrowerId, setSelectedGrowerId] = useState(route.params?.growerId ?? growers[0]?.id ?? '');
  const [fieldId, setFieldId] = useState('');
  const [fieldName, setFieldName] = useState('');
  const [crop, setCrop] = useState('');

  const filtered = useMemo(
    () => fields.filter((f) => (selectedGrowerId ? f.growerId === selectedGrowerId : true)),
    [fields, selectedGrowerId]
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fields</Text>

      <Text style={styles.label}>Grower</Text>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={selectedGrowerId} onValueChange={setSelectedGrowerId}>
          <Picker.Item label="Select grower" value="" />
          {growers.map((g) => (
            <Picker.Item key={g.id} label={g.name} value={g.id} />
          ))}
        </Picker>
      </View>

      <TextInput style={styles.input} placeholder="Field ID" value={fieldId} onChangeText={setFieldId} />
      <TextInput
        style={styles.input}
        placeholder="Field Name"
        value={fieldName}
        onChangeText={setFieldName}
      />
      <TextInput style={styles.input} placeholder="Crop" value={crop} onChangeText={setCrop} />

      <LargeButton
        title="Add Field"
        onPress={() => {
          if (!selectedGrowerId || !fieldId.trim() || !fieldName.trim()) return;
          addField({ growerId: selectedGrowerId, fieldId: fieldId.trim(), fieldName: fieldName.trim(), crop: crop.trim() });
          setFieldId('');
          setFieldName('');
          setCrop('');
        }}
      />

      <LargeButton title="Map Boundary" onPress={() => navigation.navigate('BoundaryEditor')} />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const hasBoundary = boundaries.some((b) => b.fieldId === item.id);
          return (
            <View style={styles.row}>
              <Text style={styles.fieldName}>{item.fieldName}</Text>
              <Text style={styles.meta}>{item.fieldId} • {item.crop || 'Crop N/A'}</Text>
              <LargeButton
                title={hasBoundary ? 'View Boundary' : 'Draw Boundary'}
                onPress={() => {
                  const boundary = boundaries.find((b) => b.fieldId === item.id);
                  if (boundary) {
                    navigation.navigate('BoundaryDetail', { boundaryId: boundary.id });
                  } else {
                    navigation.navigate('BoundaryEditor', { fieldId: item.id, growerId: item.growerId });
                  }
                }}
              />
            </View>
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>No fields for this grower.</Text>}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F4F6F5' },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 8 },
  label: { fontSize: 14, fontWeight: '700', marginBottom: 5 },
  pickerWrap: { backgroundColor: 'white', borderRadius: 10, borderWidth: 1, borderColor: '#D4DBD6', marginBottom: 8 },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#D4DBD6',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    fontSize: 16
  },
  list: { paddingTop: 8, paddingBottom: 120 },
  row: { backgroundColor: 'white', borderRadius: 12, padding: 12, marginBottom: 10 },
  fieldName: { fontSize: 20, fontWeight: '800' },
  meta: { color: '#4B5D54', marginBottom: 6 },
  empty: { marginTop: 30, textAlign: 'center', color: '#60716A' }
});
