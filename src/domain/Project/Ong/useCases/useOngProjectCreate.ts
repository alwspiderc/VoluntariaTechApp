import {MutationOptions} from '@infra';
import {useMutation} from '@tanstack/react-query';

import {ongProjectService} from '../ongProjectService';

export function useOngProjectCreate(options?: MutationOptions<void>) {
  const mutation = useMutation<
    void,
    Error,
    {
      name: string;
      description: string;
      communityLink: string;
      deliveryDate: string;
      ongId: string;
    }
  >({
    mutationFn: data =>
      ongProjectService.create(
        data.name,
        data.description,
        data.communityLink,
        data.deliveryDate,
        data.ongId,
      ),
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
    description,
    communityLink,
    deliveryDate,
    ongId,
  }: {
    name: string;
    description: string;
    communityLink: string;
    deliveryDate: string;
    ongId: string;
  }) {
    mutation.mutate({
      name: name,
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
