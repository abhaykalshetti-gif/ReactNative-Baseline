// Root Stack (main navigator)
export type RootStackParamList = {
  HomeStack: undefined;
  Profile: { username: string };
};

// Nested Home Stack
export type HomeStackParamList = {
  Home: undefined;
  Details: { itemId: number };
};
