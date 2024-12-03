import React, {useState} from 'react';
import {
  FlatList,
  ListRenderItemInfo,
  RefreshControl,
  StyleProp,
  ViewStyle,
} from 'react-native';

import {
  useOngProjectList,
  useUserOngGetById,
  useVolunteerProjectList,
  ViewVolunteerProjects,
} from '@domain';
import {UserTypeEnum} from '@enums';
import {useAuthCredentials} from '@services';

import {Box, Header, Icon, ProjectItem, Screen, TextInput} from '@components';

import {HomeEmpty} from './components/HomeEmpty';

export function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');

  const {authCredentials, id} = useAuthCredentials();
  const {ongId} = useUserOngGetById(id);

  const {
    volunteerProjectList,
    isError: isErrorVolunteerProjectList,
    isLoading: loadingVolunteerProjectList,
    refetch: refetchVolunteerProjectList,
  } = useVolunteerProjectList();

  const {
    ongProjectList,
    isError: isErrorOngProjectList,
    isLoading: loadingOngProjectList,
    refetch: refetchOngProjectList,
  } = useOngProjectList(ongId ?? '');

  function searchProject(text: string) {
    setSearch(text);
  }
  const filteredVolunteerProjectList = volunteerProjectList?.filter(project =>
    project.name.toLowerCase().includes(search.toLowerCase()),
  );

  function onRefresh() {
    setRefreshing(true);
    refetchOngProjectList();
    refetchVolunteerProjectList();
    setRefreshing(false);
  }

  function renderItem({item}: ListRenderItemInfo<ViewVolunteerProjects>) {
    return <ProjectItem project={item} />;
  }
  return (
    <Screen style={$screen}>
      <FlatList
        data={
          authCredentials?.userType === UserTypeEnum.ONG
            ? ongProjectList
            : filteredVolunteerProjectList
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
                onChangeText={searchProject}
                LeftComponent={<Icon color="gray3" name="search" />}
              />
            )}
          </Box>
        }
        ListEmptyComponent={
          <HomeEmpty
            loading={loadingVolunteerProjectList || loadingOngProjectList}
            error={isErrorVolunteerProjectList || isErrorOngProjectList}
            refetch={() => {
              authCredentials?.userType === UserTypeEnum.ONG
                ? refetchOngProjectList()
                : refetchVolunteerProjectList();
            }}
          />
        }
        refreshing={refreshing}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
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
