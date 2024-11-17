import {MutationOptions} from '@infra';
import {useAuthCredentials} from '@services';
import {useMutation} from '@tanstack/react-query';

import {userOngService} from '../userOngService';
import {UpdateUserOngParams} from '../userOngTypes';

export function useUserOngUpdate(options?: MutationOptions<void>) {
  const {authCredentials} = useAuthCredentials();
  const {mutate, isPending} = useMutation<
    void,
    unknown,
    {id: string; params: UpdateUserOngParams},
    UpdateUserOngParams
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

  async function updateUser(id: string, params: UpdateUserOngParams) {
    if (!authCredentials) {
      throw new Error('current user not found');
    }
    await userOngService.update(id, params);
  }

  return {
    isLoading: isPending,
    updateUserOng: (id: string, params: UpdateUserOngParams) =>
      mutate({id, params}),
  };
}
