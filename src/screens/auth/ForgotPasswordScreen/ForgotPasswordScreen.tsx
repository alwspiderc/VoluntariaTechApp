import React from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import {AuthScreenProps} from 'src/routes/navigationType';

import {Box, Button, FormTextInput, Screen, Text} from '@components';

import {
  ForgotPasswordSchema,
  forgotPasswordSchema,
} from './forgotPasswordSchema';

export function ForgotPasswordScreen({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  navigation,
}: AuthScreenProps<'ForgotPasswordScreen'>) {
  const {control, formState, handleSubmit} = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
    mode: 'onChange',
  });

  function submitForm(values: ForgotPasswordSchema) {
    console.log(values);
    //TODO: Submit form
  }

  return (
    <Screen canGoBack flex={1}>
      <Box mt="s24">
        <Text preset="headingLarge" mb="s16">
          Recuperar senha
        </Text>
        <Text preset="paragraphMedium">
          Preencha seu e-mail. Você receberá as instruções para recuperação de
          senha no seu e-mail :)
        </Text>
      </Box>
      <Box justifyContent="center" style={{marginTop: 150}}>
        <FormTextInput
          control={control}
          name="email"
          label="E-mail"
          placeholder="Digite seu e-mail"
          boxProps={{mb: 's40'}}
        />

        <Button
          disabled={!formState.isValid}
          onPress={handleSubmit(submitForm)}
          title="Recuperar senha"
        />
      </Box>
    </Screen>
  );
}
