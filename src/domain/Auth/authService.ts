import {api} from '@api';

import {authAdapter} from './authAdapter';
import {authApi} from './authApi';
import {AuthCredentials, SignUpOngData, SignUpVolunteerData} from './authTypes';

async function signIn(
  email: string,
  password: string,
): Promise<AuthCredentials> {
  try {
    const authCredentialsAPI = await authApi.signIn(email, password);

    return authAdapter.toAuthCredentials(authCredentialsAPI);
  } catch (error) {
    throw new Error('email ou senha inválido');
  }
}
async function signUpVolunteer(signUpData: SignUpVolunteerData): Promise<void> {
  await authApi.signUpVolunteer(signUpData);
}
async function signUpOng(signUpData: SignUpOngData): Promise<void> {
  await authApi.signUpOng(signUpData);
}

function updateToken(token: string) {
  api.defaults.headers.common.Authorization = `Bearer ${token}`;
}

function removeToken() {
  api.defaults.headers.common.Authorization = null;
  return Promise.resolve();
}

export const authService = {
  signIn,
  signUpVolunteer,
  signUpOng,
  updateToken,
  removeToken,
};
