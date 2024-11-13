import {MutationOptions} from '@infra';
import {useMutation} from '@tanstack/react-query';

import {authService} from '../authService';
import {SignUpVolunteerData} from '../authTypes';

export function useAuthSignUpVolunteer(options?: MutationOptions<void>) {
  const mutation = useMutation<void, Error, SignUpVolunteerData>({
    mutationFn: signUpData => authService.signUpVolunteer(signUpData),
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

  function signUp(signUpData: SignUpVolunteerData) {
    mutation.mutate(signUpData);
  }

  return {
    isLoading: mutation.isPending,
    signUp,
  };
}
