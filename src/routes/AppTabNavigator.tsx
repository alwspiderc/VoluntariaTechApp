import React from 'react';

import {UserTypeEnum} from '@enums';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {useAuthCredentials} from '@services';

import {
  HomeScreen,
  MyProfileScreen,
  MyProjectsScreen,
  CreateProjectScreen,
} from '@screens';

import {AppTabBar} from './AppTabBar';

export type AppTabBottomTabParamListVolunteer = {
  HomeScreen: undefined;
  MyProjectsScreen: undefined;
  MyProfileScreen: undefined;
};

export type AppTabBottomTabParamList = {
  HomeScreen: undefined;
  CreateProjectScreen: undefined;
  MyProfileScreen: undefined;
};
const Tab = createBottomTabNavigator<
  AppTabBottomTabParamList & AppTabBottomTabParamListVolunteer
>();

export function AppTabNavigator() {
  const {authCredentials} = useAuthCredentials();

  function renderTabBar(props: BottomTabBarProps) {
    return <AppTabBar {...props} />;
  }

  return (
    <Tab.Navigator
      tabBar={renderTabBar}
      screenOptions={{
        headerShown: false,
      }}>
      <Tab.Screen name="HomeScreen" component={HomeScreen} />

      {authCredentials?.userType === UserTypeEnum.ONG ? (
        <Tab.Screen
          name="CreateProjectScreen"
          component={CreateProjectScreen}
        />
      ) : (
        <Tab.Screen name="MyProjectsScreen" component={MyProjectsScreen} />
      )}

      <Tab.Screen name="MyProfileScreen" component={MyProfileScreen} />
    </Tab.Navigator>
  );
}
