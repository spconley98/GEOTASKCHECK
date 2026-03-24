import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import type { LatLng } from './types';

export const useCurrentLocation = () => {
  const [location, setLocation] = useState<LatLng | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const setup = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied');
        return;
      }

      const current = await Location.getCurrentPositionAsync({});
      if (active) {
        setLocation({
          latitude: current.coords.latitude,
          longitude: current.coords.longitude
        });
      }

      const watch = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          distanceInterval: 5
        },
        (next) => {
          if (active) {
            setLocation({
              latitude: next.coords.latitude,
              longitude: next.coords.longitude
            });
          }
        }
      );

      return watch;
    };

    let subscription: Location.LocationSubscription | undefined;

    setup().then((watch) => {
      subscription = watch;
    });

    return () => {
      active = false;
      subscription?.remove();
    };
  }, []);

  return { location, error };
};
