import React, {useState} from 'react';
import {FlatList, ListRenderItemInfo, StyleProp, ViewStyle} from 'react-native';

import {
  useOngProjectList,
  useVolunteerProjectList,
  ViewVolunteerProjects,
} from '@domain';
import {UserTypeEnum} from '@enums';
import {useAuthCredentials} from '@services';

import {Box, Header, Icon, ProjectItem, Screen, TextInput} from '@components';

import {HomeEmpty} from './components/HomeEmpty';

export function HomeScreen() {
  const {authCredentials} = useAuthCredentials();

  const {
    volunteerProjectList,
    isLoading: loadingVolunteerProjectList,
    refetch,
  } = useVolunteerProjectList();

  const {ongProjectList, isLoading: loadingOngProjectList} =
    useOngProjectList();
  const [search, setSearch] = useState('');

  function renderItem({item}: ListRenderItemInfo<ViewVolunteerProjects>) {
    return (
      <ProjectItem
        project={item}
        isStatus={authCredentials?.userType === UserTypeEnum.ONG}
      />
    );
  }
  return (
    <Screen style={$screen}>
      <FlatList
        data={
          authCredentials?.userType === UserTypeEnum.VOLUNTARY
            ? volunteerProjectList
            : ongProjectList
        }
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Box
            mb={
              authCredentials?.userType === UserTypeEnum.VOLUNTARY
                ? 's40'
                : 's0'
            }
            marginHorizontal="s24">
            <Header />
            {authCredentials?.userType === UserTypeEnum.VOLUNTARY && (
              <TextInput
                placeholder="Digite sua busca"
                value={search}
                onChangeText={setSearch}
                LeftComponent={<Icon color="gray3" name="search" />}
              />
            )}
          </Box>
        }
        ListEmptyComponent={
          <HomeEmpty
            loading={loadingVolunteerProjectList || loadingOngProjectList}
            error={null}
            refetch={() => {
              refetch();
            }}
          />
        }
      />
    </Screen>
  );
}
const $screen: StyleProp<ViewStyle> = {
  paddingTop: 0,
  paddingBottom: 0,
  paddingHorizontal: 0,
  flex: 1,
};
