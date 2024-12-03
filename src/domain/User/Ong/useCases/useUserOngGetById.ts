import {QueryKeys} from '@infra';
import {useQuery} from '@tanstack/react-query';

import {userOngService} from '../userOngService';

export function useUserOngGetById(id: String) {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: [QueryKeys.UserOngGetById, id],
    queryFn: () => userOngService.getById(id),
    // staleTime: 1000 * 30, // 10 seconds
    // cacheTime: 5000,
  });

  return {
    user: data,
    ongId: data?.id,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
