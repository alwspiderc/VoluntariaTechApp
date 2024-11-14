import React from 'react';

import {MyProject, Project} from '@domain';

import {useAppNavigation} from '@hooks';
import {$shadowProps} from '@theme';

import {Box, PressableBox} from '../Box/Box';
import {Image} from '../Image/Image';

import {ProjectDetailsItem} from './components/ProjectDetailsItem';

const colorStatus: {[key: string]: 'success' | 'error' | 'carrotSecondary'} = {
  APROVADA: 'success',
  RECUSADA: 'error',
  AGUARDANDO: 'carrotSecondary',
};
interface Props {
  project: Project | MyProject;
}
export function ProjectItem({project}: Props) {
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
      <Image imageURL={project.imageURL} />
      <ProjectDetailsItem project={project} />
      <Box
        backgroundColor={
          'status' in project ? colorStatus[project.status] : undefined
        }
        width={7}
      />
    </PressableBox>
  );
}
