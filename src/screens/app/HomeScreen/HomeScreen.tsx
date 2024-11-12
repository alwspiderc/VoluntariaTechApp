import React from 'react';

import {QueryKeys} from '@infra';

import {InfinityScrollList, Screen, Text} from '@components';

export function HomeScreen() {
  function renderItem() {
    return <Text>Card</Text>;
  }
  return (
    <Screen title="Voluntária Tech">
      {/* <InfinityScrollList
        queryKey={QueryKeys.ProjectList}
        // getList={() => {}}
        renderItem={renderItem}
        flatListProps={{ListHeaderComponent: <HomeScreen />}}
      /> */}
    </Screen>
  );
}
