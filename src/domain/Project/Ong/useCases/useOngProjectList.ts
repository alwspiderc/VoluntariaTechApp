import {useQuery} from '@tanstack/react-query';

import {ongProjectService} from '../ongProjectService';

export function useOngProjectList(ongId: string) {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: ['ongProjectList'],
    queryFn: () => ongProjectService.getList(ongId),
  });

  return {
    ongProjectList: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
