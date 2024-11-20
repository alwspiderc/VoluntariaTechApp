import {useQuery} from '@tanstack/react-query';

import {volunteerProjectService} from '../volunteerProjectService';

export function useVolunteerProjectList() {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: ['volunteerProjectList'],
    queryFn: () => volunteerProjectService.getList(),
    staleTime: 1000 * 30,
  });

  return {
    volunteerProjectList: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
