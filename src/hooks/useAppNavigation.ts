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

  type Params = Omit<AppStackParamList['ProjectDetailsScreen'], 'showPost'>;
  function toProjectDetails(params: Params): void {
    navigation.push('ProjectDetailsScreen', params);
  }

  function toCreateApplicationScreen(): void {
    navigation.navigate('CreateApplicationScreen');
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
