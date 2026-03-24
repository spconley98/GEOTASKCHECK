import { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import MapView, { Marker, Polygon } from 'react-native-maps';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LargeButton } from '../components/LargeButton';
import { useCurrentLocation } from '../hooks';
import { useAppStore } from '../store/useAppStore';
import type { LatLng } from '../types';
import type { RootStackParamList } from './navigationTypes';

type Props = NativeStackScreenProps<RootStackParamList, 'BoundaryEditor'>;

export const MapBoundaryEditorScreen = ({ navigation, route }: Props) => {
  const { location } = useCurrentLocation();
  const growers = useAppStore((s) => s.growers);
  const fields = useAppStore((s) => s.fields);
  const boundaries = useAppStore((s) => s.boundaries);
  const upsertBoundary = useAppStore((s) => s.upsertBoundary);

  const editingBoundary = useMemo(
    () => boundaries.find((b) => b.id === route.params?.boundaryId),
    [boundaries, route.params?.boundaryId]
  );

  const [growerId, setGrowerId] = useState(route.params?.growerId ?? editingBoundary?.growerId ?? growers[0]?.id ?? '');
  const [fieldId, setFieldId] = useState(route.params?.fieldId ?? editingBoundary?.fieldId ?? '');
  const [points, setPoints] = useState<LatLng[]>(editingBoundary?.points ?? []);

  const growerFields = fields.filter((f) => f.growerId === growerId);

  const addPoint = (point: LatLng) => setPoints((prev) => [...prev, point]);

  const removeLast = () => setPoints((prev) => prev.slice(0, -1));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Boundary Editor</Text>

      <View style={styles.selectorWrap}>
        <Text style={styles.label}>Grower</Text>
        <Picker selectedValue={growerId} onValueChange={(val) => { setGrowerId(val); setFieldId(''); }}>
          <Picker.Item label="Select grower" value="" />
          {growers.map((g) => (
            <Picker.Item key={g.id} label={g.name} value={g.id} />
          ))}
        </Picker>
      </View>

      <View style={styles.selectorWrap}>
        <Text style={styles.label}>Field</Text>
        <Picker selectedValue={fieldId} onValueChange={setFieldId}>
          <Picker.Item label="Select field" value="" />
          {growerFields.map((f) => (
            <Picker.Item key={f.id} label={`${f.fieldName} (${f.fieldId})`} value={f.id} />
          ))}
        </Picker>
      </View>

      <MapView
        style={styles.map}
        mapType="satellite"
        initialRegion={{
          latitude: location?.latitude ?? 39.8283,
          longitude: location?.longitude ?? -98.5795,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02
        }}
        onPress={(e) => addPoint(e.nativeEvent.coordinate)}
      >
        {location && <Marker coordinate={location} title="Current location" pinColor="#1D8F43" />}
        {points.length > 0 && <Polygon coordinates={points} fillColor="rgba(45, 176, 93, 0.2)" strokeColor="#2DB05D" strokeWidth={3} />}
        {points.map((point, idx) => (
          <Marker key={`${point.latitude}-${point.longitude}-${idx}`} coordinate={point} />
        ))}
      </MapView>

      <LargeButton
        title="Drop GPS Point"
        disabled={!location}
        onPress={() => location && addPoint(location)}
      />
      <LargeButton title="Undo Last Point" disabled={!points.length} onPress={removeLast} />
      <LargeButton title="Clear Points" disabled={!points.length} onPress={() => setPoints([])} />
      <LargeButton
        title={editingBoundary ? 'Save Boundary Changes' : 'Save Boundary'}
        onPress={() => {
          if (!growerId || !fieldId || points.length < 3) {
            Alert.alert('Missing info', 'Select grower/field and add at least 3 points.');
            return;
          }
          const id = upsertBoundary({ id: editingBoundary?.id, growerId, fieldId, points });
          navigation.replace('BoundaryDetail', { boundaryId: id });
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F5', padding: 12 },
  title: { fontSize: 26, fontWeight: '800', marginBottom: 8 },
  selectorWrap: {
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D4DBD6',
    marginBottom: 8
  },
  label: { fontWeight: '700', paddingTop: 8, paddingHorizontal: 10 },
  map: { flex: 1, borderRadius: 12, marginBottom: 8, minHeight: 280 }
});
