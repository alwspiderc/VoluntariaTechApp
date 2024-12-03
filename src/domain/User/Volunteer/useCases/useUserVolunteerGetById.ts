import {QueryKeys} from '@infra';
import {useQuery} from '@tanstack/react-query';

import {userVolunteerService} from '../userVolunteerService';

export function useUserVolunteerGetById(id: String) {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: [QueryKeys.UserVolunteerGetById, id],
    queryFn: () => userVolunteerService.getById(id),
    // staleTime: 1000 * 30,
  });

  return {
    user: data,
    volunteerId: data?.id,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
