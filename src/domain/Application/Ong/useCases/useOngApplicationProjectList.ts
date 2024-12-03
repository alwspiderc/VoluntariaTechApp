import {useQuery} from '@tanstack/react-query';

import {OngApplicationService} from '../OngApplicationService';

export function useOngApplicationProjectList(projectId: string) {
  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: ['ongApplicationList'],
    queryFn: () => OngApplicationService.getList(projectId),
  });

  return {
    ongApplicationProjectList: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
