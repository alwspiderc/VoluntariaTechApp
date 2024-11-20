import {MutationOptions} from '@infra';
import {useMutation} from '@tanstack/react-query';

import {ongProjectService} from '../ongProjectService';
import {CreateProjectParams} from '../ongProjectTypes';

export function useOngProjectCreate(options?: MutationOptions<void>) {
  const mutation = useMutation<void, Error, CreateProjectParams>({
    mutationFn: data => ongProjectService.create(data as CreateProjectParams),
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

  async function createOngProject({
    name,
    type,
    description,
    communityLink,
    deliveryDate,
    ongId,
  }: CreateProjectParams) {
    mutation.mutate({
      name: name,
      type: type,
      description: description,
      communityLink: communityLink,
      deliveryDate: deliveryDate,
      ongId: ongId,
    });
  }

  return {
    createOngProject,
    // isError,
  };
}
