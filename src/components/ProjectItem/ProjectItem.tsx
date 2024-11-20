import React from 'react';

import {ViewOngProjects, ViewVolunteerProjects} from '@domain';

import {useAppNavigation} from '@hooks';
import {$shadowProps} from '@theme';

import {Box, PressableBox} from '../Box/Box';
import {Icon} from '../Icon/Icon';
import {Image} from '../Image/Image';

import {ProjectDetailsItem} from './components/ProjectDetailsItem';

const colorStatus: {[key: string]: 'success' | 'error' | 'carrotSecondary'} = {
  APROVADA: 'success',
  RECUSADA: 'error',
  AGUARDANDO: 'carrotSecondary',
};
interface Props {
  project: ViewVolunteerProjects | ViewOngProjects;
  isStatus?: boolean;
}
export function ProjectItem({project, isStatus = false}: Props) {
  const navigate = useAppNavigation();

  function navigateToProjectDetailsScreen() {
    navigate.toProjectDetails(project);
  }

  return (
    <PressableBox
      onPress={navigateToProjectDetailsScreen}
      backgroundColor="background"
      paddingLeft="s24"
      marginBottom="s16"
      flexDirection="row"
      paddingVertical="s10"
      justifyContent="space-between"
      style={$shadowProps}>
      {project?.ongId?.linkImg ? (
        <Image imageURL={project?.ongId?.linkImg} />
      ) : (
        <Icon name="search" size={100} color="gray1" />
      )}

      <ProjectDetailsItem project={project} />
      <Box
        backgroundColor={
          'status' in project && isStatus
            ? colorStatus[project.status]
            : undefined
        }
        width={7}
      />
    </PressableBox>
  );
}
