import {AuthCredentials, AuthCredentialsAPI} from './authTypes';

function toAuthCredentials(
  authCredentialsAPI: AuthCredentialsAPI,
): AuthCredentials {
  return {
    token: authCredentialsAPI.token,
    userType: authCredentialsAPI.userType,
    id: authCredentialsAPI.id,
  };
}

export const authAdapter = {toAuthCredentials};
