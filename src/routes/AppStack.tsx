import React from 'react';

import {
  ApplicationOng,
  ApplicationVolunteer,
  UserOng,
  UserVolunteer,
  ViewOngProjects,
  ViewVolunteerProjects,
} from '@domain';
import {NavigatorScreenParams} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {
  CreateApplicationScreen,
  EditProfileScreen,
  EditProjectScreen,
  ProfileDetailsScreen,
  ProjectDetailsApplicationVolunteerScreen,
  ProjectDetailsScreen,
  SettingsScreen,
} from '@screens';

import {
  AppTabBottomTabParamList,
  AppTabBottomTabParamListVolunteer,
  AppTabNavigator,
} from './AppTabNavigator';

export type AppStackParamList = {
  AppTabNavigator: NavigatorScreenParams<AppTabBottomTabParamList>;
  AppTabNavigatorVolunteer: NavigatorScreenParams<AppTabBottomTabParamListVolunteer>;

  ProjectDetailsScreen: ViewVolunteerProjects | ViewOngProjects;
  ProjectDetailsApplicationVolunteerScreen:
    | ApplicationVolunteer
    | ApplicationOng;
  CreateApplicationScreen:
    | ViewVolunteerProjects
    | ApplicationVolunteer
    | ApplicationOng;
  SettingsScreen: undefined;
  EditProfileScreen: {
    user: UserOng | UserVolunteer | undefined;
  };
  EditProjectScreen: ViewVolunteerProjects;
  ProfileDetailsScreen: {
    name: string;
    imageURL: string;
    skills: string;
    availability: string;
    reason: string;
  };
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        fullScreenGestureEnabled: true,
      }}
      initialRouteName="AppTabNavigator">
      <Stack.Screen name="AppTabNavigator" component={AppTabNavigator} />
      <Stack.Screen
        name="AppTabNavigatorVolunteer"
        component={AppTabNavigator}
      />
      <Stack.Screen
        name="ProjectDetailsScreen"
        component={ProjectDetailsScreen}
      />
      <Stack.Screen
        name="ProjectDetailsApplicationVolunteerScreen"
        component={ProjectDetailsApplicationVolunteerScreen}
      />
      <Stack.Screen
        name="CreateApplicationScreen"
        component={CreateApplicationScreen}
      />
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
      <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
      <Stack.Screen name="EditProjectScreen" component={EditProjectScreen} />
      <Stack.Screen
        name="ProfileDetailsScreen"
        component={ProfileDetailsScreen}
      />
    </Stack.Navigator>
  );
}
