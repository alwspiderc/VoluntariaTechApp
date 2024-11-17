export interface AuthCredentials {
  token: string;
  userType: string;
  id?: string;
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

export interface SignUpOngData {
  email: string;
  name: string;
  cnpj: string;

  password: string;
  passwordConfirmation?: string;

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
  id?: string;
}
