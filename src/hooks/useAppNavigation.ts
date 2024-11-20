import {ViewVolunteerProjects} from '@domain';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
// import {useAuthCredentials} from '@services';

import {AppStackParamList} from '@routes';

export function useAppNavigation() {
  // const {authCredentials} = useAuthCredentials();

  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  // function toProfile(userId: number) {
  //   if (authCredentials?.user.id === userId) {
  //     navigation.navigate('AppTabNavigator', {screen: 'MyProfileScreen'});
  //   } else {
  //     navigation.push('ProfileScreen', {userId});
  //   }
  // }

  type Params = AppStackParamList['ProjectDetailsScreen'];
  function toProjectDetails(params: Params): void {
    navigation.push('ProjectDetailsScreen', params);
  }

  function toCreateApplicationScreen(
    projectParam: ViewVolunteerProjects,
  ): void {
    navigation.navigate('CreateApplicationScreen', projectParam);
  }
  // function toPostDetails(params: Params): void {
  //   navigation.push('PostCommentScreen', {...params, showPost: true});
  // }

  const navigate = {
    // toProfile,
    toProjectDetails,
    toCreateApplicationScreen,
    // toPostDetails,
  };

  return navigate;
}
