import React from 'react';

import {maskDate} from '@utils';
import {Controller, UseControllerProps, FieldValues} from 'react-hook-form';

import {TextInput, TextInputProps} from '@components';

interface FormTextInputProps<FormType extends FieldValues>
  extends Omit<TextInputProps, 'defaultValue'>,
    UseControllerProps<FormType> {
  formatText?: boolean;
}

export function FormTextInput<FormType extends FieldValues>({
  control,
  name,
  rules,
  formatText = false,
  ...textInputProps
}: FormTextInputProps<FormType>) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({field, fieldState}) => (
        <TextInput
          errorMessage={fieldState.error?.message}
          value={field.value}
          onChangeText={text =>
            field.onChange(formatText ? maskDate(text) : text)
          }
          {...textInputProps}
        />
      )}
    />
  );
}
