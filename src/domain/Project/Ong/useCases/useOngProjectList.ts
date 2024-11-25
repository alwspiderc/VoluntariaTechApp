import {useQuery} from '@tanstack/react-query';

import {ongProjectService} from '../ongProjectService';

export function useOngProjectList(ongId: string) {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: ['ongProjectList'],
    queryFn: () => ongProjectService.getList(ongId),
    staleTime: 1000 * 30,
  });

  return {
    ongProjectList: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
