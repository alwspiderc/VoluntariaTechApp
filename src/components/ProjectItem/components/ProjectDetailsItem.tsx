import React from 'react';

import {
  ApplicationOng,
  ApplicationVolunteer,
  ViewOngProjects,
  ViewVolunteerProjects,
} from '@domain';

import {Box} from '../../Box/Box';
import {Text} from '../../Text/Text';

interface Props {
  application?: ApplicationVolunteer | ApplicationOng;
  project?: ViewVolunteerProjects | ViewOngProjects;
}

export function ProjectDetailsItem({project, application}: Props) {
  return (
    <Box paddingLeft="s8" justifyContent="center" flex={1}>
      <Text color="gray1" preset="paragraphSmall">
        {project?.type || application?.projectId.type}
      </Text>
      <Text color="grayBlack" preset="paragraphSmall" bold>
        {project?.name || application?.projectId.name}
      </Text>
      {/* {(project || application) && (
        <ProjectBottomItem
          volunteers={project?.volunteers || application?.projectId.volunteers}
          numberVolunteers={
            project?.volunteers?.length ||
            application?.projectId.volunteers?.length
          }
          date={project?.deliveryDate || application?.projectId.deliveryDate}
        />
      )} */}
    </Box>
  );
}
