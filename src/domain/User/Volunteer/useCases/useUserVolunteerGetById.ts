import {QueryKeys} from '@infra';
import {useQuery} from '@tanstack/react-query';

import {userVolunteerService} from '../userVolunteerService';

export function useUserVolunteerGetById(id: String) {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: [QueryKeys.UserVolunteerGetById, id],
    queryFn: () => userVolunteerService.getById(id),
    staleTime: 1000 * 30, // 10 seconds
    // cacheTime: 5000,
  });

  return {
    user: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
