import React from 'react';
import {
  FlatList,
  Linking,
  ListRenderItemInfo,
  StyleProp,
  ViewStyle,
} from 'react-native';

import {ViewOngProjects, ViewVolunteerProjects} from '@domain';
import {
  // StatusApplicationEnum,
  UserTypeEnum,
} from '@enums';
import {useNavigation} from '@react-navigation/native';
import {useAuthCredentials} from '@services';

import {
  Box,
  Button,
  // Icon,
  // Image,
  PressableBox,
  Screen,
  Text,
} from '@components';
import {useAppNavigation, useAppSafeArea} from '@hooks';
// import {$shadowProps} from '@theme';

// const colorStatus: {[key: string]: 'success' | 'error' | 'carrotSecondary'} = {
//   APROVADA: 'success',
//   RECUSADA: 'error',
//   AGUARDANDO: 'carrotSecondary',
// };

export function ProjectDetailsScreen({
  route,
}: {
  route: {params: ViewVolunteerProjects | ViewOngProjects};
}) {
  const navigation = useNavigation();
  const {top} = useAppSafeArea();
  const {authCredentials} = useAuthCredentials();
  const navigate = useAppNavigation();
  const projectParam = route.params;

  // const status = 'status' in route.params ? route.params.status : undefined;

  function navigateToCreateApplicationScreen() {
    navigate.toCreateApplicationScreen(projectParam);
  }
  function navigateToEditProjectScreen() {
    // TODO: navigate to edit project screen
    // navigate.toEditProjectScreen();
    navigation.navigate('EditProjectScreen', projectParam);
  }
  function navigateToProfileDetailsScreen(member: ViewVolunteerProjects) {
    member;
    // navigation.navigate('ProfileDetailsScreen', {
    //   name: member.name,
    //   imageURL: member.imageURL,
    //   skills: member.skills,
    //   availability: 'Segunda pela manhã',
    //   reason:
    //     'Desejo fazer parte do projeto porque me identifico com o tema e porque quero melhorar minhas habilidades na praticando.',
    // });
    // TODO: navigate to details profile screen
    // navigate.toDetailsProfileScreen();
  }
  function handleGoLinkCommunity() {
    Linking.openURL(projectParam.communityLink);
  }

  const $screen: StyleProp<ViewStyle> = {
    paddingTop: top,
    paddingBottom: 0,
    paddingHorizontal: 0,
    flex: 1,
  };

  function renderItem({item}: ListRenderItemInfo<ViewVolunteerProjects>) {
    return (
      <Box>
        {authCredentials?.userType === UserTypeEnum.ONG && (
          <PressableBox onPress={() => navigateToProfileDetailsScreen(item)}>
            {/* <Box
              flexDirection="row"
              justifyContent="space-between"
              style={$shadowProps}
              bg="background"
              marginBottom="s16"
              paddingVertical="s10"
              paddingHorizontal="s24">
              <Image imageURL={item.imageURL} />
              <Box flex={1} ml="s10" mt="s10">
                <Box>
                  <Text bold preset="paragraphSmall">
                    {item.name}
                  </Text>
                  <Box flexDirection="row">
                    <Text bold preset="paragraphSmall">
                      Cargo:{' '}
                    </Text>
                    <Text color="primary" preset="paragraphSmall">
                      {item.skills}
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
                      // onPress={navigateToEditProjectScreen}
                      height={25}
                    />
                    <Button
                      title="Recusar"
                      backgroundColor="redError"
                      // onPress={navigateToEditProjectScreen}
                      height={25}
                    />
                  </Box>
                )}
              </Box>
              <Box justifyContent="center">
                <Icon name="chevronRight" />
              </Box>
            </Box> */}
          </PressableBox>
        )}
      </Box>
    );
  }

  return (
    <Screen canGoBack style={$screen} leftCanGoBack>
      <FlatList
        data={[]}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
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
              <>
                {/* <>
                  {status === StatusApplicationEnum.APPROVED && (
                    <Box pb="s40" paddingHorizontal="s24">
                      <Button
                        title="Link da comunidade"
                        preset="outline"
                        onPress={handleGoLinkCommunity}
                      />
                    </Box>
                  )}

                  <Box
                    width={'100%'}
                    height={70}
                    bg={colorStatus[status]}
                    justifyContent="center"
                    alignItems="center"
                    mt={
                      status === StatusApplicationEnum.APPROVED ? 's0' : 's60'
                    }>
                    <Text preset="headingMedium">{status}</Text>
                  </Box>
                </> */}
                <Box pb="s40" marginHorizontal="s24">
                  <Button
                    title="Me candidatar"
                    preset="outline"
                    onPress={navigateToCreateApplicationScreen}
                  />
                </Box>
              </>
            )}

            {authCredentials?.userType === UserTypeEnum.ONG && (
              <Box paddingHorizontal="s24">
                <Box pb="s40">
                  <Button
                    title="Editar Projeto"
                    onPress={navigateToEditProjectScreen}
                    mb="s16"
                  />
                  <Button
                    title="Link da comunidade"
                    preset="outline"
                    onPress={handleGoLinkCommunity}
                  />
                </Box>
                <Text preset="headingMedium" mb="s16">
                  Candidatos
                </Text>
              </Box>
            )}
          </Box>
        }
      />
    </Screen>
  );
}
