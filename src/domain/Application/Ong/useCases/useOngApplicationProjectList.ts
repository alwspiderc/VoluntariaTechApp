import {useQuery} from '@tanstack/react-query';

import {OngApplicationService} from '../OngApplicationService';

export function useOngApplicationProjectList(projectId: string) {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: ['ongApplicationList'],
    queryFn: () => OngApplicationService.getList(projectId),
    staleTime: 1000 * 30,
  });

  return {
    ongApplicationProjectList: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
