import React from 'react';
import {FlatList, ListRenderItemInfo, StyleProp, ViewStyle} from 'react-native';

import {MyProject} from '@domain';

import {Box, Header, ProjectItem, Screen} from '@components';

// import {HomeEmpty} from './components/HomeEmpty';
// import {HomeHeader} from './components/HomeHeader';

const projects = [
  {
    id: 1,
    title: 'Meu primeiro projeto sobre saúde',
    details:
      "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'AGUARDANDO',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 2,
    title: 'Meu segundo projeto sobre saúde',
    details:
      'is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'APROVADA',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 3,
    title: 'Meu terceiro projeto sobre saúde',
    details:
      'is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'RECUSADA',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 4,
    title: 'Meu quarto projeto sobre saúde',
    details:
      'is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'AGUARDANDO',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 5,
    title: 'Meu quarto projeto sobre saúde',
    details:
      'is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'APROVADA',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 6,
    title: 'Meu quarto projeto sobre saúde',
    details:
      'is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'RECUSADA',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 7,
    title: 'Meu quarto projeto sobre saúde',
    details:
      'is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'AGUARDANDO',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 8,
    title: 'Meu quarto projeto sobre saúde',
    details:
      'is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'APROVADA',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
  {
    id: 9,
    title: 'Meu quarto projeto sobre saúde',
    details:
      'is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
    status: 'RECUSADA',
    members: [
      {
        id: 1,
        name: 'João',
        imageURL: 'https://picsum.photos/200/300',
        status: 'AGUARDANDO',
        skills: 'Desenvolvedor',
      },
      {
        id: 2,
        name: 'Maria',
        imageURL: 'https://picsum.photos/200/300',
        status: 'APROVADA',
        skills: 'Desenvolvedor',
      },
      {
        id: 3,
        name: 'José',
        imageURL: 'https://picsum.photos/200/300',
        status: 'RECUSADA',
        skills: 'Desenvolvedor',
      },
    ],
    numberMembers: 6,
  },
];

export function MyProjectsScreen() {
  function renderItem({item}: ListRenderItemInfo<MyProject>) {
    return <ProjectItem project={item} />;
  }

  return (
    <Screen style={$screen}>
      <FlatList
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
