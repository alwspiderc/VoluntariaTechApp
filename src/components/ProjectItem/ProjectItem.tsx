import React from 'react';

import {
  ApplicationVolunteer,
  ApplicationOng,
  ViewOngProjects,
  ViewVolunteerProjects,
} from '@domain';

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
  project?: ViewVolunteerProjects | ViewOngProjects;
  application?: ApplicationVolunteer | ApplicationOng;
  isStatus?: boolean;
  isMyproject?: boolean;
}
export function ProjectItem({
  project = {} as ViewVolunteerProjects | ViewOngProjects,
  application = {} as ApplicationVolunteer | ApplicationOng,
  isStatus = false,
  isMyproject = false,
}: Props) {
  const navigate = useAppNavigation();

  function navigateToProjectDetailsScreen() {
    navigate.toProjectDetails(project);
  }

  function navigateProjectDetailsApplicationVolunteerScreen() {
    navigate.toProjectDetailsApplicationVolunteer(application);
  }

  return (
    <PressableBox
      onPress={
        isMyproject
          ? navigateProjectDetailsApplicationVolunteerScreen
          : navigateToProjectDetailsScreen
      }
      backgroundColor="background"
      paddingLeft="s24"
      marginBottom="s16"
      flexDirection="row"
      paddingVertical="s10"
      justifyContent="space-between"
      style={$shadowProps}>
      {project?.ongId?.linkImg || application.projectId.ongId.linkImg ? (
        <Image
          imageURL={
            project?.ongId?.linkImg || application.projectId.ongId.linkImg
          }
        />
      ) : (
        <Icon name="search" size={100} color="gray1" />
      )}

      <ProjectDetailsItem application={application} project={project} />
      <Box
        backgroundColor={
          project && isStatus ? colorStatus[project.status] : undefined
        }
        width={7}
      />
    </PressableBox>
  );
}
