import {useAuthCredentials} from '@services';
import {useQuery} from '@tanstack/react-query';

import {ongProjectService} from '../ongProjectService';

export function useOngProjectList() {
  const {authCredentials} = useAuthCredentials();

  const {data, isLoading, isError, refetch, isFetching} = useQuery({
    queryKey: ['ongProjectList'],
    queryFn: () => ongProjectService.getList(),
    staleTime: 1000 * 30,
  });

  const ongProjectList = data?.filter(
    project =>
      project?.ongId?.userId && project.ongId.userId === authCredentials?.id,
  );

  return {
    ongProjectList,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
