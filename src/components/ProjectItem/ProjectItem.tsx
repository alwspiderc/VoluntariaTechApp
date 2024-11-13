import React from 'react';

import {Project} from '@domain';

import {useAppNavigation} from '@hooks';
import {$shadowProps} from '@theme';

import {Box, PressableBox} from '../Box/Box';
import {Image} from '../Image/Image';

import {ProjectDetailsItem} from './components/ProjectDetailsItem';

interface Props {
  project: Project;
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
      justifyContent="space-between"
      style={$shadowProps}>
      <Image imageURL={project.imageURL} />
      <ProjectDetailsItem project={project} />
      <Box backgroundColor="redError" width={7} />
    </PressableBox>
  );
}
