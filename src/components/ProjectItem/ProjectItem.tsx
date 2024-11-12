import React from 'react';

import {Project} from '@domain';

import {$shadowProps} from '@theme';

import {PressableBox} from '../Box/Box';
import {Image} from '../Image/Image';

import {ProjectDetailsItem} from './components/ProjectDetailsItem';

interface Props {
  project: Project;
}
export function ProjectItem({project}: Props) {
  return (
    <PressableBox
      backgroundColor="background"
      paddingHorizontal="s24"
      marginBottom="s16"
      flexDirection="row"
      style={$shadowProps}>
      <Image imageURL={project.imageURL} />
      <ProjectDetailsItem project={project} />
    </PressableBox>
  );
}
