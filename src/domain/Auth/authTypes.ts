export interface AuthCredentials {
  token: string;
  userType: string;
}
export interface SignUpVolunteerData {
  email: string;
  name: string;
  cpf: string;

  password: string;
  passwordConfirmation?: string;

  skills: string;
  linkImg: string;
  userType: string;
}
export interface FieldIsAvailableAPI {
  message: string;
  isAvailable: boolean;
}

export interface AuthCredentialsAPI {
  token: string;
  userType: string;
}
