import React from 'react';

import {Box, Screen, Text} from '@components';

export function ProfileDetailsScreen() {
  return (
    <Screen canGoBack>
      <Box>
        <Text preset="headingMedium" mb="s16">
          Profile Details
        </Text>
      </Box>
    </Screen>
  );
}
