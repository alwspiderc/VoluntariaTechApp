import React from 'react';

import {Box, Button, RadioButtonSelector, Screen, Text} from '@components';
import {AuthScreenProps} from '@routes';

type Option = {
  label: string;
  description?: string;
};
const items: Option[] = [
  {
    label: 'ONG',
  },
  {
    label: 'Voluntário(a)',
  },
];

export function ChooseAccountTypeScreen({
  navigation,
}: AuthScreenProps<'ChooseAccountTypeScreen'>) {
  const [selectedItem, setSelectedItem] = React.useState<Option | undefined>({
    label: 'ONG',
  });

  function handleSelectItem(item: Option) {
    setSelectedItem(item);
  }

  function navigateToSignUpScreen() {
    if (selectedItem?.label === 'ONG') {
      navigation.navigate('NGOSignUpScreen');
    } else {
      navigation.navigate('VolunteerSignUpScreen');
    }
  }

  return (
    <Screen canGoBack scrollable>
      <Box mt="s24" mb="s40">
        <Text preset="headingLarge" mb="s16">
          Escolher um tipo de conta
        </Text>
        <Text preset="paragraphMedium">
          Escolha qual tipo de conta deseja realizar cadastro.
        </Text>
      </Box>
      <Box mb="s40">
        <RadioButtonSelector
          items={items}
          selectedItem={selectedItem}
          onSelect={handleSelectItem}
          labelKey="label"
          valueKey="label"
          descriptionKey="description"
        />
        <Button
          mt="s32"
          // disabled={!formState.isValid}
          onPress={navigateToSignUpScreen}
          title="Escolher"
        />
      </Box>
    </Screen>
  );
}
