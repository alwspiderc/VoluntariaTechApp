import React from 'react';

import {Box, BoxProps, Text} from '@components';
import {useAppSafeArea} from '@hooks';

export function HomeHeader() {
  const {top} = useAppSafeArea();
  return (
    <Box {...$wrapper} style={{paddingTop: top}}>
      <Text>Voluntária</Text>
      <Text color="primary" style={{marginLeft: 2}}>
        Tech
      </Text>
    </Box>
  );
}
const $wrapper: BoxProps = {
  flexDirection: 'row',
  paddingBottom: 's24',
};
