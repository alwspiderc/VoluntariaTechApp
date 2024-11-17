import {MutationOptions} from '@infra';
import {useAuthCredentials} from '@services';
import {useMutation} from '@tanstack/react-query';

import {userVolunteerService} from '../userVolunteerService';
import {UpdateUserVolunteerParams} from '../userVolunteerTypes';

export function useUserVolunteerUpdate(options?: MutationOptions<void>) {
  const {authCredentials} = useAuthCredentials();
  const {mutate, isPending} = useMutation<
    void,
    unknown,
    {id: string; params: UpdateUserVolunteerParams},
    UpdateUserVolunteerParams
  >({
    mutationFn: ({id, params}) => updateUser(id, params),
    retry: false,
    onError: () => {
      if (options?.onError) {
        //TODO: handle error
      }
    },
    onSuccess: () => {
      if (options?.onSuccess) {
        options.onSuccess();
      }
    },
  });

  async function updateUser(id: string, params: UpdateUserVolunteerParams) {
    if (!authCredentials) {
      throw new Error('current user not found');
    }
    await userVolunteerService.update(id, params);
  }

  return {
    isLoading: isPending,
    updateUserVolunteer: (id: string, params: UpdateUserVolunteerParams) =>
      mutate({id, params}),
  };
}
