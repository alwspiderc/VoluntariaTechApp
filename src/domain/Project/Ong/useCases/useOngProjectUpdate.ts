import {MutationOptions} from '@infra';
import {useMutation} from '@tanstack/react-query';

import {ongProjectService} from '../ongProjectService';
import {CreateProjectParams} from '../ongProjectTypes';

export function useOngProjectUpdate(options?: MutationOptions<void>) {
  const {mutate, isPending} = useMutation<
    void,
    unknown,
    {id: string; params: CreateProjectParams},
    CreateProjectParams
  >({
    mutationFn: ({id, params}) => updateProject(id, params),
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

  async function updateProject(id: string, params: CreateProjectParams) {
    await ongProjectService.update(id, params);
  }

  return {
    isLoading: isPending,
    updateProject: (id: string, params: CreateProjectParams) =>
      mutate({id, params}),
  };
}
