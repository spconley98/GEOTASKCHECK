import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polygon } from 'react-native-maps';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LargeButton } from '../components/LargeButton';
import { useAppStore } from '../store/useAppStore';
import { pointInPolygon } from '../utils/geo';
import type { RootStackParamList } from './navigationTypes';

type Props = NativeStackScreenProps<RootStackParamList, 'BoundaryDetail'>;

export const BoundaryDetailScreen = ({ navigation, route }: Props) => {
  const boundary = useAppStore((s) => s.boundaries.find((b) => b.id === route.params.boundaryId));
  const field = useAppStore((s) => s.fields.find((f) => f.id === boundary?.fieldId));
  const grower = useAppStore((s) => s.growers.find((g) => g.id === boundary?.growerId));
  const deleteBoundary = useAppStore((s) => s.deleteBoundary);

  if (!boundary || !field || !grower) {
    return (
      <View style={styles.center}>
        <Text>Boundary not found.</Text>
      </View>
    );
  }

  const center = boundary.points[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{field.fieldName}</Text>
      <Text style={styles.meta}>{grower.name}</Text>
      <Text style={styles.meta}>Field ID: {field.fieldId}</Text>
      <Text style={styles.meta}>Crop: {field.crop || 'N/A'}</Text>
      <Text style={styles.meta}>Points: {boundary.points.length}</Text>

      <MapView
        style={styles.map}
        mapType="satellite"
        initialRegion={{
          latitude: center.latitude,
          longitude: center.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02
        }}
      >
        <Polygon coordinates={boundary.points} fillColor="rgba(45, 176, 93, 0.2)" strokeColor="#2DB05D" strokeWidth={3} />
        {boundary.points.map((point, idx) => (
          <Marker key={`${point.latitude}-${point.longitude}-${idx}`} coordinate={point} />
        ))}
      </MapView>

      <Text style={styles.meta}>Point-in-polygon check ready for Phase 2 auto checkoffs.</Text>
      <Text style={styles.meta}>Sample check (first point in own polygon): {pointInPolygon(boundary.points[0], boundary.points) ? 'Inside' : 'Outside'}</Text>

      <LargeButton
        title="Edit Boundary"
        onPress={() => navigation.navigate('BoundaryEditor', { boundaryId: boundary.id })}
      />
      <LargeButton
        title="Delete Boundary"
        onPress={() =>
          Alert.alert('Delete boundary?', 'This action cannot be undone.', [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: () => {
                deleteBoundary(boundary.id);
                navigation.navigate('Fields');
              }
            }
          ])
        }
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F5' },
  content: { padding: 16, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 4 },
  meta: { fontSize: 16, color: '#40514A', marginBottom: 3 },
  map: { height: 320, borderRadius: 12, marginVertical: 12 }
});
