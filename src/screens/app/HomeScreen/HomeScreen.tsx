import React from 'react';
import {FlatList} from 'react-native';

import {Screen, Text} from '@components';

export function HomeScreen() {
  function renderItem() {
    return <Text>Card</Text>;
  }
  return (
    <Screen title="Voluntária Tech">
      <Text preset="headingMedium">Meus projetos</Text>

      <FlatList
        data={[1, 2, 3, 4, 5]}
        renderItem={renderItem}
        keyExtractor={item => item.toString()}
      />
    </Screen>
  );
}
