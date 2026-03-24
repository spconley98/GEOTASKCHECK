export type LatLng = {
  latitude: number;
  longitude: number;
};

export type Grower = {
  id: string;
  name: string;
  createdAt: string;
};

export type Field = {
  id: string;
  growerId: string;
  fieldId: string;
  fieldName: string;
  crop: string;
  createdAt: string;
};

export type FieldBoundary = {
  id: string;
  growerId: string;
  fieldId: string;
  points: LatLng[];
  createdAt: string;
  updatedAt: string;
};

export type WeeklyVisitAssignment = {
  id: string;
  weekStartIso: string;
  fieldId: string;
  required: boolean;
};

export type VisitEvent = {
  id: string;
  fieldId: string;
  boundaryId: string;
  timestampIso: string;
  weekStartIso: string;
  source: 'auto-geofence' | 'manual';
};
