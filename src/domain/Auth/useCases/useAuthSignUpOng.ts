import {MutationOptions} from '@infra';
import {useMutation} from '@tanstack/react-query';

import {authService} from '../authService';
import {SignUpOngData} from '../authTypes';

export function useAuthSignUpOng(options?: MutationOptions<void>) {
  const mutation = useMutation<void, Error, SignUpOngData>({
    mutationFn: signUpData => authService.signUpOng(signUpData),
    retry: false,
    onSuccess: () => {
      if (options?.onSuccess) {
        options.onSuccess();
      }
    },
    onError: error => {
      if (options?.onError) {
        options.onError(error.message);
      }
    },
  });

  function signUp(signUpData: SignUpOngData) {
    mutation.mutate(signUpData);
  }

  return {
    isLoading: mutation.isPending,
    signUp,
  };
}
