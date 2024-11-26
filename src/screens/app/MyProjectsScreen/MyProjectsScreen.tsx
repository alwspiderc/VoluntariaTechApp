import React from 'react';
import {FlatList, ListRenderItemInfo, StyleProp, ViewStyle} from 'react-native';

import {
  ApplicationVolunteer,
  ApplicationOng,
  useUserVolunteerGetById,
  useVolunteerApplicationProject,
} from '@domain';
import {useAuthCredentials} from '@services';

import {Box, Header, ProjectItem, Screen} from '@components';

import {HomeEmpty} from '../HomeScreen/components/HomeEmpty';

export function MyProjectsScreen() {
  function renderItem({
    item,
  }: ListRenderItemInfo<ApplicationVolunteer | ApplicationOng>) {
    return <ProjectItem application={item} isMyproject={true} />;
  }

  const {id} = useAuthCredentials();

  const {volunteerId} = useUserVolunteerGetById(id);

  const {volunteerApplicationList} = useVolunteerApplicationProject(
    volunteerId ?? '',
  );

  return (
    <Screen style={$screen}>
      <FlatList
        data={volunteerApplicationList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListHeaderComponent={
          <Box marginHorizontal="s24">
            <Header />
          </Box>
        }
        ListEmptyComponent={
          <HomeEmpty loading={false} error={null} refetch={() => {}} />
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
