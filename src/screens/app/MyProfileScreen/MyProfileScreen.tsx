import React from 'react';

import {useAuthSignOut} from '@domain';

import {Box, Button, Text} from '@components';

export function MyProfileScreen() {
  const {signOut} = useAuthSignOut();
  return (
    <Box flex={1} justifyContent="center" alignItems="center">
      <Text>My Profile Screen</Text>
      <Button
        mt="s48"
        // loading={isLoading}
        title="Sair da conta"
        onPress={signOut}
      />
    </Box>
  );
}
