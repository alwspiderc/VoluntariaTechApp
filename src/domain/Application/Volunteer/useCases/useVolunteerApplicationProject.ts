import {useAuthCredentials} from '@services';
import {useQuery} from '@tanstack/react-query';

import {volunteerApplicationService} from '../volunteerApplicationService';

export function useVolunteerApplicationProject() {
  const {id} = useAuthCredentials();

  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: ['volunteerApplicationList'],
    queryFn: () => volunteerApplicationService.getList(),
  });

  const list = data?.filter(item => item?.voluntaryId?.userId === id);

  return {
    data: list,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
