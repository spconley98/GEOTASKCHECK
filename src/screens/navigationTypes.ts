export type RootStackParamList = {
  Growers: undefined;
  Fields: { growerId?: string } | undefined;
  BoundaryEditor: { boundaryId?: string; fieldId?: string; growerId?: string } | undefined;
  BoundaryDetail: { boundaryId: string };
};
