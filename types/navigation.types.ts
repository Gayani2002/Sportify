import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  '(auth)': NavigatorScreenParams<AuthStackParamList>;
  '(tabs)': NavigatorScreenParams<TabsParamList>;
  'details/[id]': { id: string };
  '+not-found': undefined;
};

export type AuthStackParamList = {
  login: undefined;
  register: undefined;
};

export type TabsParamList = {
  index: undefined;
  favourites: undefined;
  profile: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}