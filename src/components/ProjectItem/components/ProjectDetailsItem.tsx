import React from 'react';

import {ViewOngProjects, ViewVolunteerProjects} from '@domain';

import {Box} from '../../Box/Box';
import {Text} from '../../Text/Text';

import {ProjectBottomItem} from './ProjectBottomItem';

interface Props {
  project: ViewVolunteerProjects | ViewOngProjects;
}

export function ProjectDetailsItem({project}: Props) {
  return (
    <Box paddingLeft="s8" justifyContent="center" flex={1}>
      <Text color="gray1" preset="paragraphSmall">
        {project?.type}
      </Text>
      <Text color="grayBlack" preset="paragraphSmall" bold>
        {project.name}
      </Text>
      {project && (
        <ProjectBottomItem
          volunteers={project?.volunteers}
          numberVolunteers={project?.volunteers?.length}
          date={project.deliveryDate}
        />
      )}
    </Box>
  );
}
