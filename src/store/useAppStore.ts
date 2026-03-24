import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Field, FieldBoundary, Grower, LatLng } from '../types';

type AppState = {
  growers: Grower[];
  fields: Field[];
  boundaries: FieldBoundary[];
  addGrower: (name: string) => void;
  addField: (input: Omit<Field, 'id' | 'createdAt'>) => void;
  upsertBoundary: (input: {
    id?: string;
    growerId: string;
    fieldId: string;
    points: LatLng[];
  }) => string;
  deleteBoundary: (id: string) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      growers: [],
      fields: [],
      boundaries: [],
      addGrower: (name) =>
        set((state) => ({
          growers: [
            ...state.growers,
            {
              id: uuidv4(),
              name: name.trim(),
              createdAt: new Date().toISOString()
            }
          ]
        })),
      addField: (input) =>
        set((state) => ({
          fields: [
            ...state.fields,
            {
              ...input,
              id: uuidv4(),
              createdAt: new Date().toISOString()
            }
          ]
        })),
      upsertBoundary: (input) => {
        const now = new Date().toISOString();
        const id = input.id ?? uuidv4();
        set((state) => {
          const existing = state.boundaries.find((b) => b.id === id);
          if (existing) {
            return {
              boundaries: state.boundaries.map((b) =>
                b.id === id
                  ? {
                      ...b,
                      growerId: input.growerId,
                      fieldId: input.fieldId,
                      points: input.points,
                      updatedAt: now
                    }
                  : b
              )
            };
          }

          return {
            boundaries: [
              ...state.boundaries,
              {
                id,
                growerId: input.growerId,
                fieldId: input.fieldId,
                points: input.points,
                createdAt: now,
                updatedAt: now
              }
            ]
          };
        });
        return id;
      },
      deleteBoundary: (id) =>
        set((state) => ({
          boundaries: state.boundaries.filter((b) => b.id !== id)
        }))
    }),
    {
      name: 'geo-task-check-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);
