import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Linking,
  ListRenderItemInfo,
  RefreshControl,
  StyleProp,
  ViewStyle,
} from 'react-native';

import {
  ApplicationVolunteer,
  ApplicationOng,
  useOngApplicationProjectList,
  useOngApplicationProjectUpdateStatus,
} from '@domain';
import {StatusApplicationEnum, UserTypeEnum} from '@enums';
import {useNavigation} from '@react-navigation/native';
import {useAuthCredentials} from '@services';

import {
  Box,
  Button,
  Icon,
  Image,
  PressableBox,
  Screen,
  Text,
} from '@components';
import {useAppNavigation, useAppSafeArea} from '@hooks';
import {AppStackParamList} from '@routes';
import {$shadowProps} from '@theme';

const colorStatus: {[key: string]: 'success' | 'error' | 'carrotSecondary'} = {
  APROVADO: 'success',
  RECUSADO: 'error',
  AGUARDANDO: 'carrotSecondary',
};

export function ProjectDetailsScreen({
  route,
}: {
  route: {params: AppStackParamList['ProjectDetailsScreen']};
}) {
  const [refreshing, setRefreshing] = useState(false);

  const navigate = useAppNavigation();
  const navigation = useNavigation();
  const {top} = useAppSafeArea();
  const {authCredentials} = useAuthCredentials();
  const {updateApplicationStatus} = useOngApplicationProjectUpdateStatus({
    onSuccess: () => refetch(),
  });
  const projectParam = route.params;

  function navigateToEditProjectScreen() {
    navigation.navigate('EditProjectScreen', projectParam);
  }

  function navigateToProfileDetailsScreen(
    application: ApplicationVolunteer | ApplicationOng,
  ) {
    navigation.navigate('ProfileDetailsScreen', {
      name: application?.voluntaryId.name,
      imageURL: application?.voluntaryId.linkImg,
      skills: application?.voluntaryId.skills,
      availability: application?.availability,
      reason: application?.description,
    });
  }

  const {ongApplicationProjectList, refetch, isLoading} =
    useOngApplicationProjectList(projectParam.id);

  useEffect(() => {
    refetch();
  }, [projectParam, refetch]);

  function handleGoLinkCommunity() {
    Linking.openURL(projectParam.communityLink);
  }

  function navigateToCreateApplicationScreen() {
    navigate.toCreateApplicationScreen(projectParam);
  }

  const $screen: StyleProp<ViewStyle> = {
    paddingTop: top,
    paddingBottom: 0,
    paddingHorizontal: 0,
    flex: 1,
  };
  function onRefresh() {
    setRefreshing(true);
    refetch();
    setRefreshing(false);
  }

  function renderItem({
    item,
  }: ListRenderItemInfo<ApplicationVolunteer | ApplicationOng>) {
    async function handleAcceptApplication() {
      updateApplicationStatus(item.id, StatusApplicationEnum.APPROVED);
    }
    async function handleRefusedApplication() {
      updateApplicationStatus(item.id, StatusApplicationEnum.REFUSED);
    }

    return (
      <Box>
        {authCredentials?.userType === UserTypeEnum.ONG && (
          <PressableBox onPress={() => navigateToProfileDetailsScreen(item)}>
            <Box
              flexDirection="row"
              justifyContent="space-between"
              style={$shadowProps}
              bg="background"
              marginBottom="s16"
              paddingVertical="s10"
              paddingHorizontal="s24">
              <Image imageURL={item.voluntaryId?.linkImg} />
              <Box flex={1} ml="s10" mt="s10">
                <Box>
                  <Text bold preset="paragraphSmall">
                    {item.voluntaryId?.name}
                  </Text>
                  <Box flexDirection="row">
                    <Text bold preset="paragraphSmall">
                      Habilidades:{' '}
                    </Text>
                    <Text color="primary" preset="paragraphSmall">
                      {item?.voluntaryId?.skills}
                    </Text>
                  </Box>
                  <Text
                    preset="paragraphSmall"
                    color={colorStatus[item.status]}>
                    {item.status}
                  </Text>
                </Box>

                {item.status === StatusApplicationEnum.WAITING && (
                  <Box flexDirection="row" gap="s10" mt="s16">
                    <Button
                      title="Aceitar"
                      backgroundColor="greenSuccess"
                      onPress={handleAcceptApplication}
                      height={25}
                      loading={isLoading}
                    />
                    <Button
                      title="Recusar"
                      backgroundColor="redError"
                      onPress={handleRefusedApplication}
                      height={25}
                      loading={isLoading}
                    />
                  </Box>
                )}
              </Box>
              <Box justifyContent="center">
                <Icon name="chevronRight" />
              </Box>
            </Box>
          </PressableBox>
        )}
      </Box>
    );
  }

  return (
    <Screen canGoBack style={$screen} leftCanGoBack>
      <FlatList
        data={ongApplicationProjectList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        ListHeaderComponent={
          <Box>
            <Box marginHorizontal="s24">
              <Text preset="headingMedium" mb="s16">
                {projectParam.name}
              </Text>
              <Text mb="s56" textAlign="justify">
                {projectParam.description}
              </Text>
            </Box>
            {authCredentials?.userType === UserTypeEnum.VOLUNTARY && (
              <Box pb="s40" marginHorizontal="s24" marginTop="s24">
                <Button
                  title="Me candidatar"
                  preset="outline"
                  onPress={navigateToCreateApplicationScreen}
                />
              </Box>
            )}

            {authCredentials?.userType === UserTypeEnum.ONG && (
              <Box paddingHorizontal="s24">
                <Box pb="s40">
                  {ongApplicationProjectList?.length === 0 && (
                    <Button
                      title="Editar Projeto"
                      onPress={navigateToEditProjectScreen}
                      mb="s16"
                    />
                  )}
                  <Button
                    title="Link da comunidade"
                    preset="outline"
                    onPress={handleGoLinkCommunity}
                  />
                </Box>

                {ongApplicationProjectList &&
                  ongApplicationProjectList.length > 0 && (
                    <Text preset="headingMedium" mb="s16">
                      Candidatos
                    </Text>
                  )}
              </Box>
            )}
          </Box>
        }
        refreshing={refreshing}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </Screen>
  );
}
