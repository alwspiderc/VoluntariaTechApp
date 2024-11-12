import React from 'react';

import {Box} from '../../Box/Box';
import {Text} from '../../Text/Text';

export function ProjectDetailPlusItem({
  numberMembers,
}: {
  numberMembers: number;
}) {
  return (
    <Box
      width={20}
      height={20}
      backgroundColor="gray1"
      borderRadius="s12"
      justifyContent="center"
      alignItems="center">
      <Text preset="paragraphCaptionSmall" color="grayWhite">
        +{numberMembers}
      </Text>
    </Box>
  );
}
