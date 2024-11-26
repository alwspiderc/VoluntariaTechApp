import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {AppStackParamList} from '@routes';

export function useAppNavigation() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  type ParamsProjectDetails = AppStackParamList['ProjectDetailsScreen'];
  function toProjectDetails(params: ParamsProjectDetails): void {
    navigation.push('ProjectDetailsScreen', params);
  }

  type ParamsProjectDetailsApplicationVolunteer =
    AppStackParamList['ProjectDetailsApplicationVolunteerScreen'];

  function toProjectDetailsApplicationVolunteer(
    params: ParamsProjectDetailsApplicationVolunteer,
  ): void {
    navigation.navigate('ProjectDetailsApplicationVolunteerScreen', params);
  }

  function toCreateApplicationScreen(
    projectParam: AppStackParamList['CreateApplicationScreen'],
  ): void {
    navigation.navigate('CreateApplicationScreen', projectParam);
  }

  const navigate = {
    toProjectDetails,
    toCreateApplicationScreen,
    toProjectDetailsApplicationVolunteer,
  };

  return navigate;
}
