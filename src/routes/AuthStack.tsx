import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';

// import {IconProps} from '@components';
import {
  ChooseAccountTypeScreen,
  ForgotPasswordScreen,
  LoginScreen,
  NGOSignUpScreen,
  VolunteerSignUpScreen,
} from '@screens';

export type AuthStackParamList = {
  LoginScreen: undefined;

  VolunteerSignUpScreen: undefined;
  NGOSignUpScreen: undefined;
  ForgotPasswordScreen: undefined;
  ChooseAccountTypeScreen: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        fullScreenGestureEnabled: true,
      }}
      initialRouteName="LoginScreen">
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen
        name="VolunteerSignUpScreen"
        component={VolunteerSignUpScreen}
      />
      <Stack.Screen name="NGOSignUpScreen" component={NGOSignUpScreen} />
      <Stack.Screen
        name="ForgotPasswordScreen"
        component={ForgotPasswordScreen}
      />
      <Stack.Screen
        name="ChooseAccountTypeScreen"
        component={ChooseAccountTypeScreen}
      />
    </Stack.Navigator>
  );
}
