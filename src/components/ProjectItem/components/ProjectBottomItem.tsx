import React from 'react';

import {ViewVolunteers} from '@domain';
import {dateUtils} from '@utils';

import {Box} from '../../Box/Box';
import {Image} from '../../Image/Image';
import {Text} from '../../Text/Text';

import {ProjectDetailPlusItem} from './ProjectDetailPlusItem';

export function ProjectBottomItem({
  volunteers,
  numberVolunteers,
  date,
}: {
  volunteers: ViewVolunteers[] | undefined;
  numberVolunteers: number | undefined;
  date: string;
}) {
  return (
    <Box flexDirection="row" paddingTop="s12" gap="s4" alignItems="center">
      <Box flexDirection="row" gap="s4">
        {volunteers?.map(volunteer => (
          <Image
            key={volunteer.id}
            height={20}
            width={20}
            imageURL={volunteer.imageURL}
          />
        ))}
      </Box>

      {numberVolunteers && numberVolunteers > 4 ? (
        <ProjectDetailPlusItem numberMembers={numberVolunteers - 4} />
      ) : null}

      <Text color="gray1" preset="paragraphCaptionSmall">
        {dateUtils.formatDateBR(date)}
      </Text>
    </Box>
  );
}
