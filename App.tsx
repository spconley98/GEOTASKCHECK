import 'react-native-get-random-values';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { BoundaryDetailScreen } from './src/screens/BoundaryDetailScreen';
import { FieldListScreen } from './src/screens/FieldListScreen';
import { GrowerListScreen } from './src/screens/GrowerListScreen';
import { MapBoundaryEditorScreen } from './src/screens/MapBoundaryEditorScreen';
import type { RootStackParamList } from './src/screens/navigationTypes';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator>
        <Stack.Screen name="Growers" component={GrowerListScreen} />
        <Stack.Screen name="Fields" component={FieldListScreen} />
        <Stack.Screen
          name="BoundaryEditor"
          component={MapBoundaryEditorScreen}
          options={{ title: 'Map Boundary' }}
        />
        <Stack.Screen
          name="BoundaryDetail"
          component={BoundaryDetailScreen}
          options={{ title: 'Boundary Detail' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
