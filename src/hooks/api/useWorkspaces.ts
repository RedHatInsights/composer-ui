import { useQuery } from '@tanstack/react-query';
import { baseResponseGenerator, SupportedAPIs, WorkspacesResponse } from '../../utils/mocks';
import useChrome from '@redhat-cloud-services/frontend-components/useChrome';

export const useWorkspaces = () => {
  const chrome = useChrome();

  return useQuery({
    queryKey: ['workspaces'],
    queryFn: async () => {
      const user = await chrome.auth.getUser();
      return await baseResponseGenerator<WorkspacesResponse>(
        user?.identity.user?.username || '',
        SupportedAPIs.AllWorkspaces
      );
    }
  });
};
