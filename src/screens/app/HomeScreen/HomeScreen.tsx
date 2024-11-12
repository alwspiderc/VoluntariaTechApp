import React, {useState} from 'react';
import {FlatList, ListRenderItemInfo, StyleProp, ViewStyle} from 'react-native';

import {Project} from '@domain';

import {Box, Icon, ProjectItem, Screen, TextInput} from '@components';

import {HomeEmpty} from './components/HomeEmpty';
import {HomeHeader} from './components/HomeHeader';

const projects = [
  {
    id: 1,
    title: 'Meu primeiro projeto sobre saúde',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 2,
    title: 'Meu segundo projeto sobre Animais',
    type: 'Animais',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 3,
    title: 'Meu terceiro projeto sobre Tecnologia',
    type: 'Tecnologia',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 4,
    title: 'Meu quarto projeto sobre Saúde',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 5,
    title: 'Meu quinto projeto sobre Saúde',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 6,
    title: 'Meu sexto projeto sobre Saúde',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 7,
    title: 'Meu sétimo projeto sobre Saúde',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 8,
    title: 'Meu sétimo projeto sobre Saúde',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 9,
    title: 'Meu sétimo projeto sobre Saúde',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
      },
    ],
    numberMembers: 6,
  },
];
export function HomeScreen() {
  const [search, setSearch] = useState('');
  function renderItem({item}: ListRenderItemInfo<Project>) {
    return <ProjectItem project={item} />;
  }
  return (
    <Screen style={$screen}>
      <FlatList
        data={projects}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        ListHeaderComponent={
          <Box mb="s40" marginHorizontal="s24">
            <HomeHeader />
            <TextInput
              placeholder="Digite sua busca"
              value={search}
              onChangeText={setSearch}
              LeftComponent={<Icon color="gray3" name="search" />}
            />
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
