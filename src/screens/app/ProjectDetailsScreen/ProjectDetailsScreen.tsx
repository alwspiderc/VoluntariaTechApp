import React from 'react';
import {FlatList, StyleProp, ViewStyle} from 'react-native';

import {UserTypeEnum} from '@enums';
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
import {AppScreenProps} from '@routes';
import {$shadowProps} from '@theme';

export function ProjectDetailsScreen({
  route,
}: AppScreenProps<'ProjectDetailsScreen'>) {
  const {top} = useAppSafeArea();
  const {authCredentials} = useAuthCredentials();
  const navigate = useAppNavigation();

  const title = route.params.title;
  const details = route.params.details;

  function navigateToCreateApplicationScreen() {
    navigate.toCreateApplicationScreen();
  }
  function navigateToEditProjectScreen() {
    // TODO: navigate to edit project screen
    // navigate.toEditProjectScreen();
  }
  function navigateToDetailsProfileScreen() {
    // TODO: navigate to details profile screen
    // navigate.toDetailsProfileScreen();
  }

  const $screen: StyleProp<ViewStyle> = {
    paddingTop: top,
    paddingBottom: 0,
    paddingHorizontal: 0,
  };

  function renderItem({item}: {item: string}) {
    return (
      <Box>
        {authCredentials?.userType === UserTypeEnum.VOLUNTARY && (
          <Box marginHorizontal="s24" pb="s40">
            <Button
              title="Me candidatar"
              preset="outline"
              onPress={navigateToCreateApplicationScreen}
            />
          </Box>
        )}

        {authCredentials?.userType === UserTypeEnum.ONG && (
          <Box>
            <Box marginHorizontal="s24" pb="s40">
              <Button
                title="Editar"
                onPress={navigateToEditProjectScreen}
                mb="s16"
              />
              <Button
                title="Link da comunidade"
                preset="outline"
                // onPress={navigateToEditProjectScreen}
              />
            </Box>
            <Box mt="s16">
              <Text preset="headingMedium" mb="s16" marginHorizontal="s24">
                Candidatos
              </Text>

              <PressableBox onPress={navigateToDetailsProfileScreen}>
                <Box
                  flexDirection="row"
                  justifyContent="space-between"
                  style={$shadowProps}
                  bg="background"
                  paddingHorizontal="s24">
                  <Image imageURL={item} />
                  <Box flex={1} ml="s10" mt="s10">
                    <Box>
                      <Text bold preset="paragraphSmall">
                        Mario Bentido
                      </Text>
                      <Box flexDirection="row">
                        <Text bold preset="paragraphSmall">
                          Cargo:{' '}
                        </Text>
                        <Text color="primary" preset="paragraphSmall">
                          Front-end
                        </Text>
                      </Box>
                    </Box>
                    <Box flexDirection="row" gap="s10" mt="s16">
                      <Button
                        title="Aceitar"
                        backgroundColor="greenSuccess"
                        onPress={navigateToEditProjectScreen}
                        height={25}
                      />
                      <Button
                        title="Recusar"
                        backgroundColor="redError"
                        onPress={navigateToEditProjectScreen}
                        height={25}
                      />
                    </Box>
                  </Box>
                  <Box justifyContent="center">
                    <Icon name="chevronRight" />
                  </Box>
                </Box>
              </PressableBox>
            </Box>
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Screen canGoBack style={$screen} leftCanGoBack>
      <FlatList
        data={['https://picsum.photos/200/300']}
        renderItem={renderItem}
        keyExtractor={item => item}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        ListHeaderComponent={
          <Box marginHorizontal="s24">
            <Text preset="headingMedium" mb="s16">
              {title}
            </Text>
            <Text mb="s56" textAlign="justify">
              {details}
            </Text>
          </Box>
        }
      />
    </Screen>
  );
}
