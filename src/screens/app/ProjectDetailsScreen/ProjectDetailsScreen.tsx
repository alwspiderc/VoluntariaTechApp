import React from 'react';

import {Button, Screen, Text} from '@components';
import {useAppNavigation} from '@hooks';
import {AppScreenProps} from '@routes';

export function ProjectDetailsScreen({
  route,
}: AppScreenProps<'ProjectDetailsScreen'>) {
  const navigate = useAppNavigation();

  const title = route.params.title;
  const details = route.params.details;

  function navigateToCreateApplicationScreen() {
    navigate.toCreateApplicationScreen();
  }

  return (
    <Screen canGoBack flex={1}>
      <Text preset="headingMedium" mb="s16">
        {title}
      </Text>
      <Text mb="s56">{details}</Text>

      <Button
        title="Me candidatar"
        preset="outline"
        onPress={navigateToCreateApplicationScreen}
      />
    </Screen>
  );
}
