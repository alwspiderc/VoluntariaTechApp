import React, {useState} from 'react';
import {FlatList, ListRenderItemInfo, StyleProp, ViewStyle} from 'react-native';

import {Project} from '@domain';
import {UserTypeEnum} from '@enums';
import {useAuthCredentials} from '@services';

import {Box, Header, Icon, ProjectItem, Screen, TextInput} from '@components';

import {HomeEmpty} from './components/HomeEmpty';

const projects = [
  {
    id: 1,
    title: 'Meu primeiro projeto sobre saúde',
    details:
      "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    type: 'Saúde',
    date: '9 Setemb, 2024',
    imageURL: 'https://picsum.photos/200/300',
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
export function HomeScreen() {
  const {authCredentials} = useAuthCredentials();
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
