import {MutationOptions} from '@infra';
import {useMutation} from '@tanstack/react-query';

import {OngApplicationService} from '../OngApplicationService';

export function useOngApplicationProjectUpdateStatus(
  options?: MutationOptions<void>,
) {
  const {mutate, isPending} = useMutation<
    void,
    unknown,
    {applicationId: string; status: string},
    {applicationId: string; status: string}
  >({
    mutationFn: ({applicationId, status}) =>
      updateApplicationStatus(applicationId, status),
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

  async function updateApplicationStatus(
    applicationId: string,
    status: string,
  ) {
    await OngApplicationService.updateApplicationStatus(applicationId, status);
  }

  return {
    isLoading: isPending,
    updateApplicationStatus: (applicationId: string, status: string) =>
      mutate({applicationId, status}),
  };
}
