import {AuthCredentials} from '@domain';
import axios from 'axios';

/**
 * use your computer network IP Address when running on a real device.
 *
 * i.e: `'http://192.168.20.15:3333/'`
 */

export const BASE_URL = 'http://192.168.1.236:3000/api/';
export const api = axios.create({
  baseURL: BASE_URL,
});
type InterceptorProps = {
  authCredentials: AuthCredentials | null;
  saveCredentials: (ac: AuthCredentials) => Promise<void>;
  removeCredentials: () => Promise<void>;
};

export function registerInterceptor({}: InterceptorProps) {
  const interceptor = api.interceptors.response.use(
    response => response,
    async responseError => {
      return Promise.reject(responseError);
    },
  );

  // remove listener when component unmount
  return () => api.interceptors.response.eject(interceptor);
}
