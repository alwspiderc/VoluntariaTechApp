import {IconProps} from '@components';

import {
  AppTabBottomTabParamList,
  AppTabBottomTabParamListVolunteer,
} from './AppTabNavigator';

export const mapOngScreenToProps: Record<
  keyof AppTabBottomTabParamList,
  {
    label: string;
    icon: {
      focused: IconProps['name'];
    };
  }
> = {
  HomeScreen: {
    label: 'Início',
    icon: {
      focused: 'homeFill',
    },
  },

  CreateProjectScreen: {
    label: 'Novo projeto',
    icon: {
      focused: 'plusFill',
    },
  },
  MyProfileScreen: {
    label: 'Meu perfil',
    icon: {
      focused: 'profileFill',
    },
  },
};

export const mapVolunterScreenToProps: Record<
  keyof AppTabBottomTabParamListVolunteer,
  {
    label: string;
    icon: {
      focused: IconProps['name'];
    };
  }
> = {
  HomeScreen: {
    label: 'Início',
    icon: {
      focused: 'homeFill',
    },
  },

  MyProjectsScreen: {
    label: 'Candidaturas',
    icon: {
      focused: 'fileFill',
    },
  },
  MyProfileScreen: {
    label: 'Meu perfil',
    icon: {
      focused: 'profileFill',
    },
  },
};
