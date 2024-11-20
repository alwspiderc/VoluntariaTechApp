import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';

// import {ViewVolunteerProjects} from '@domain';

import {Screen} from '@components';

// import {HomeEmpty} from './components/HomeEmpty';
// import {HomeHeader} from './components/HomeHeader';

export function MyProjectsScreen() {
  // function renderItem({item}: ListRenderItemInfo<ViewVolunteerProjects>) {
  //   return <ProjectItem project={item} />;
  // }

  return (
    <Screen style={$screen}>
      <></>
      {/* <FlatList
        data={projects}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        ListHeaderComponent={
          <Box marginHorizontal="s24">
            <Header />
          </Box>
        }
        // ListEmptyComponent={
        //   <HomeEmpty loading={false} error={null} refetch={() => {}} />
        // }
      /> */}
    </Screen>
  );
}

const $screen: StyleProp<ViewStyle> = {
  paddingTop: 0,
  paddingBottom: 0,
  paddingHorizontal: 0,
  flex: 1,
};
