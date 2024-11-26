import {useQuery} from '@tanstack/react-query';

import {volunteerApplicationService} from '../volunteerApplicationService';

export function useVolunteerApplicationProject(voluntaryId: string) {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: ['volunteerApplicationList'],
    queryFn: () => volunteerApplicationService.getList(voluntaryId),
    staleTime: 1000 * 30,
  });

  return {
    volunteerApplicationList: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
