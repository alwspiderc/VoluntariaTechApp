import {api} from '@api';

import {
  AuthCredentialsAPI,
  SignUpOngData,
  SignUpVolunteerData,
} from './authTypes';

async function signIn(
  email: string,
  password: string,
): Promise<AuthCredentialsAPI> {
  const response = await api.post<AuthCredentialsAPI>('login', {
    email,
    password,
  });
  return response.data;
}

async function signUpVolunteer(signUpData: SignUpVolunteerData): Promise<void> {
  const dataToSend = {...signUpData};
  delete dataToSend.passwordConfirmation;

  await api.post('register', dataToSend);
}

async function signUpOng(signUpData: SignUpOngData): Promise<void> {
  const dataToSend = {...signUpData};
  delete dataToSend.passwordConfirmation;

  console.log('signUpData', dataToSend);
  await api.post('register', dataToSend);
}

export const authApi = {
  signIn,
  signUpVolunteer,
  signUpOng,
};
