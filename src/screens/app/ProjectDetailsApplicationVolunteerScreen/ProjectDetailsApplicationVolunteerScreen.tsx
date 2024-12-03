import React from 'react';
import {Linking, StyleProp, ViewStyle} from 'react-native';

import {StatusApplicationEnum} from '@enums';

import {Box, Button, Screen, Text} from '@components';
import {useAppNavigation, useAppSafeArea} from '@hooks';
import {AppStackParamList} from '@routes';

const colorStatus: {[key: string]: 'success' | 'error' | 'carrotSecondary'} = {
  APROVADO: 'success',
  RECUSADO: 'error',
  AGUARDANDO: 'carrotSecondary',
};

export function ProjectDetailsApplicationVolunteerScreen({
  route,
}: {
  route: {
    params: AppStackParamList['ProjectDetailsApplicationVolunteerScreen'];
  };
}) {
  const {top} = useAppSafeArea();
  const navigate = useAppNavigation();
  const projectParam = route.params;
  const status = 'status' in route.params ? route.params.status : undefined;

  function navigateToCreateApplicationScreen() {
    navigate.toCreateApplicationScreen(projectParam);
  }

  function handleGoLinkCommunity() {
    const communityLink = projectParam.projectId.communityLink;
    Linking.openURL(communityLink);
  }

  const $screen: StyleProp<ViewStyle> = {
    paddingTop: top,
    paddingBottom: 0,
    paddingHorizontal: 0,
    flex: 1,
  };

  return (
    <Screen canGoBack style={$screen} leftCanGoBack>
      <Box marginHorizontal="s24">
        <Text preset="headingMedium" mb="s16">
          {projectParam.projectId.name}
        </Text>
        <Text mb="s56" textAlign="justify">
          {projectParam.description}
        </Text>
      </Box>

      {projectParam.status === StatusApplicationEnum.APPROVED && (
        <Box pb="s40" paddingHorizontal="s24">
          <Button
            title="Link da comunidade"
            preset="outline"
            onPress={handleGoLinkCommunity}
          />
        </Box>
      )}

      <>
        <Box
          width={'100%'}
          height={70}
          bg={colorStatus[status || StatusApplicationEnum.WAITING]}
          justifyContent="center"
          alignItems="center"
          mt={status === StatusApplicationEnum.APPROVED ? 's0' : 's60'}>
          <Text preset="headingMedium">{status}</Text>
        </Box>
        {!projectParam.status && (
          <Box pb="s40" marginHorizontal="s24" marginTop="s24">
            <Button
              title="Me candidatar"
              preset="outline"
              onPress={navigateToCreateApplicationScreen}
            />
          </Box>
        )}
      </>
    </Screen>
  );
}
