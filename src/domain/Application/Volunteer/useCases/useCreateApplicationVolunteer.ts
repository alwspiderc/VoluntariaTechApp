import {MutationOptions} from '@infra';
import {useMutation} from '@tanstack/react-query';

import {CreateApplicationParams} from '../volunteerApplicationTypes';
import {volunteerProjectService} from '../volunteerProjectService';

export function useCreateApplicationVolunteer(options?: MutationOptions<void>) {
  const mutation = useMutation<void, Error, CreateApplicationParams>({
    mutationFn: data =>
      volunteerProjectService.createApplication({
        voluntaryId: data.voluntaryId,
        projectId: data.projectId,
        availability: data.availability,
        description: data.description,
        status: data.status,
      }),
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

  async function createApplication({
    voluntaryId,
    projectId,
    availability,
    description,
    status,
  }: CreateApplicationParams) {
    mutation.mutate({
      voluntaryId: voluntaryId,
      projectId: projectId,
      availability: availability,
      description: description,
      status: status,
    });
  }

  return {
    createApplication,
    // isError,
  };
}
