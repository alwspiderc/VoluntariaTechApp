import React from 'react';

import {Box, Image, Screen, Text} from '@components';
import {AppStackParamList} from '@routes';

export function ProfileDetailsScreen({
  route,
}: {
  route: {params: AppStackParamList['ProfileDetailsScreen']};
}) {
  const {name, imageURL, skills, availability, reason} = route.params;

  return (
    <Screen canGoBack scrollable>
      <Text preset="headingMedium" mb="s24">
        {name}
      </Text>
      <Box width={'100%'} alignItems="center">
        <Image imageURL={imageURL} width={300} height={300} />
      </Box>
      <Box mt="s60">
        <Box mb="s16">
          <Text preset="headingMedium" color="primary">
            Habilidades
          </Text>
          <Text>{skills}</Text>
        </Box>

        <Box mb="s16">
          <Text preset="headingMedium" color="primary">
            Disponibilidade
          </Text>
          <Text>{availability}</Text>
        </Box>

        <Box mb="s16">
          <Text preset="headingMedium" color="primary">
            Por que você deseja participar do projeto?
          </Text>
          <Text>{reason}</Text>
        </Box>
      </Box>
    </Screen>
  );
}
