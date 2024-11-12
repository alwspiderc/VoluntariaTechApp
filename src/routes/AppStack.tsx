import React from 'react';

import {Project} from '@domain';
import {NavigatorScreenParams} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {CreateApplicationScreen, ProjectDetailsScreen} from '@screens';

import {AppTabBottomTabParamList, AppTabNavigator} from './AppTabNavigator';

export type AppStackParamList = {
  AppTabNavigator: NavigatorScreenParams<AppTabBottomTabParamList>;
  ProjectDetailsScreen: Project;
  CreateApplicationScreen: undefined;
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
        name="ProjectDetailsScreen"
        component={ProjectDetailsScreen}
      />
      <Stack.Screen
        name="CreateApplicationScreen"
        component={CreateApplicationScreen}
      />
    </Stack.Navigator>
  );
}
