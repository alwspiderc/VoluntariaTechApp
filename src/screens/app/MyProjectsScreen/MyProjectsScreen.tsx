import React, {useState} from 'react';
import {
  FlatList,
  ListRenderItemInfo,
  RefreshControl,
  StyleProp,
  ViewStyle,
} from 'react-native';

import {ApplicationVolunteer, useVolunteerApplicationProject} from '@domain';

import {Box, Header, ProjectItem, Screen} from '@components';

import {HomeEmpty} from '../HomeScreen/components/HomeEmpty';

export function MyProjectsScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: volunteerApplicationList,
    isLoading,
    isError,
    refetch,
  } = useVolunteerApplicationProject();

  function onRefresh() {
    setRefreshing(true);
    refetch();
    setRefreshing(false);
  }

  function renderItem({item}: ListRenderItemInfo<ApplicationVolunteer>) {
    return <ProjectItem application={item} isMyProject={true} />;
  }

  return (
    <Screen style={$screen}>
      <FlatList
        data={volunteerApplicationList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Box marginHorizontal="s24">
            <Header />
          </Box>
        }
        ListEmptyComponent={
          <HomeEmpty
            loading={isLoading}
            error={isError}
            refetch={() => refetch()}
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
