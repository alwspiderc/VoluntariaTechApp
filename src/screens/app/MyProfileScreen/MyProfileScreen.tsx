import React, {useCallback} from 'react';

import {useUserOngGetById, useUserVolunteerGetById} from '@domain';
import {UserTypeEnum} from '@enums';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useAuthCredentials} from '@services';

import {Box, Button, Screen, Text} from '@components';
import {AppTabScreenProps} from '@routes';

import {HeaderProfile} from './components/HeaderProfile';

export function MyProfileScreen({}: AppTabScreenProps<'MyProfileScreen'>) {
  const {id, authCredentials} = useAuthCredentials();
  const {user: volunteer, refetch: refetchVolunteer} =
    useUserVolunteerGetById(id);
  const {user: ong, refetch: refetchOng} = useUserOngGetById(id);

  const user =
    authCredentials?.userType === UserTypeEnum.VOLUNTARY ? volunteer : ong;

  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      if (authCredentials?.userType === UserTypeEnum.VOLUNTARY) {
        refetchVolunteer();
      } else {
        refetchOng();
      }
    }, [authCredentials?.userType, refetchVolunteer, refetchOng]),
  );

  function navigateToEditProfileScreen() {
    navigation.navigate('EditProfileScreen', {user});
  }

  return (
    <Screen>
      <HeaderProfile />
      <Text preset="headingSmall" textAlign="center" paddingHorizontal="s24">
        {user?.name}
      </Text>

      <Box mt="s40">
        <Text preset="headingSmall" mb="s10">
          Sobre
        </Text>
        <Text preset="paragraphSmall" textAlign="justify">
          is simply dummy text of the printing and typesetting industry. Lorem
          Ipsum has been the industry's standard dummy text ever since the
          1500s, when an unknown printer took a galley of type and scrambled it
          to make a type specimen book. It has survived not only five centuries,
          but also the leap into electronic typesetting, remaining essentially
          unchanged. It was popularised in the 1960s with the release of
          Letraset sheets containing Lorem Ipsum passages, and more recently
          with desktop publishing software like Aldus PageMaker including
          versions of Lorem Ipsum.
        </Text>
      </Box>

      <Button
        title="Editar perfil"
        preset="outline"
        mt="s24"
        onPress={navigateToEditProfileScreen}
      />
    </Screen>
  );
}
