import React from 'react';

import {Project} from '@domain';

import {Box} from '../../Box/Box';
import {Text} from '../../Text/Text';

import {ProjectBottomItem} from './ProjectBottomItem';

interface Props {
  project: Project;
}

export function ProjectDetailsItem({project}: Props) {
  return (
    <Box paddingLeft="s8" justifyContent="center" flex={1}>
      <Text color="gray1" preset="paragraphSmall">
        {project.type}
      </Text>
      <Text color="grayBlack" preset="paragraphSmall" bold>
        {project.title}
      </Text>
      <ProjectBottomItem
        members={project.members}
        numberMembers={project.numberMembers}
        date={project.date}
      />
    </Box>
  );
}
