import {api} from '@api';

import {AuthCredentialsAPI} from './authTypes';

async function signIn(
  email: string,
  password: string,
): Promise<AuthCredentialsAPI> {
  console.log(email + password);
  const response = await api.post<AuthCredentialsAPI>('login', {
    email,
    password,
  });
  console.log(response.data);
  return response.data;
}

export const authApi = {
  signIn,
};
