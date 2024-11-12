import React from 'react';

import {Member} from '@domain';

import {Box} from '../../Box/Box';
import {Image} from '../../Image/Image';
import {Text} from '../../Text/Text';

import {ProjectDetailPlusItem} from './ProjectDetailPlusItem';

export function ProjectBottomItem({
  members,
  numberMembers,
  date,
}: {
  members: Member[];
  numberMembers: number;
  date: string;
}) {
  return (
    <Box flexDirection="row" paddingTop="s12" gap="s4" alignItems="center">
      <Box flexDirection="row" gap="s4">
        {members.map(member => (
          <Image
            key={member.id}
            height={20}
            width={20}
            imageURL={member.imageURL}
          />
        ))}
      </Box>
      <ProjectDetailPlusItem numberMembers={numberMembers - 4} />
      <Text color="gray1" preset="paragraphCaptionSmall">
        - {date}
      </Text>
    </Box>
  );
}
