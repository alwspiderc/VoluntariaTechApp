import React, {useCallback, useState} from 'react';
import {RefreshControl} from 'react-native';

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
  const [refreshing, setRefreshing] = useState(false);
  const user =
    authCredentials?.userType === UserTypeEnum.VOLUNTARY ? volunteer : ong;
  const refresh =
    authCredentials?.userType === UserTypeEnum.VOLUNTARY
      ? refetchVolunteer
      : refetchOng;
  const navigation = useNavigation();

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    refresh().finally(() => setRefreshing(false));
  }, [refresh]);

  useFocusEffect(
    useCallback(() => {
      onRefresh();
    }, [onRefresh]),
  );

  function navigateToEditProfileScreen() {
    navigation.navigate('EditProfileScreen', {user});
  }

  return (
    <Screen
      scrollable
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <HeaderProfile imageURL={user?.linkImg} />
      <Text preset="headingSmall" textAlign="center" paddingHorizontal="s24">
        {user?.name}
      </Text>
      {user && ('mission' in user || user?.description) ? (
        <Box mt="s40">
          <Text preset="headingSmall" mb="s10">
            {authCredentials?.userType === UserTypeEnum.VOLUNTARY
              ? 'Sobre'
              : 'Missão'}
          </Text>
          <Text preset="paragraphSmall" textAlign="justify">
            {'mission' in user ? user.mission : user?.description}
          </Text>
        </Box>
      ) : null}

      <Button
        title="Editar perfil"
        preset="outline"
        mt="s24"
        onPress={navigateToEditProfileScreen}
      />
    </Screen>
  );
}
