interface Feature {
  name: string;
  id: string;
}

interface Workspace {
  name: string;
  id: string;
  features: Feature[];
}

export interface WorkspaceWithChildren extends Workspace {
  children: WorkspaceWithChildren[];
}

interface WorkspaceResponse {
  body: Workspace;
}

export interface WorkspacesResponse {
  body: WorkspaceWithChildren[];
}

interface FeaturesResponse {
  body: Feature[];
}

export enum SupportedAPIs {
  SingleWorkspace,
  AllWorkspaces,
  AllFeatures
}

const minimumFeaturesResponse: FeaturesResponse = {
  body: []
};

const baseFeaturesResponse: FeaturesResponse = {
  body: [
    {
      name: 'feature-1',
      id: 'feature-1-id'
    },
    {
      name: 'feature-2',
      id: 'feature-2-id'
    },
    {
      name: 'feature-3',
      id: 'feature-3-id'
    },
    {
      name: 'feature-4',
      id: 'feature-4-id'
    }
  ]
};

const minimumSingleWorkspaceResponse: WorkspaceResponse = {
  body: {
    name: 'workspace-1',
    id: 'workspace-1-id',
    features: []
  }
};

const baseSingleWorkspaceResponse: WorkspaceResponse = {
  body: {
    name: 'workspace-1',
    id: 'workspace-1-id',
    features: baseFeaturesResponse.body
  }
};

const minimumAllWorkspaceResponse: WorkspacesResponse = {
  body: [
    {
      name: 'root-workspace',
      id: 'root-workspace-id',
      children: [
        {
          name: 'default-workspace',
          id: 'default-workspace-id',
          features: [],
          children: []
        }
      ],
      features: []
    }
  ]
};

const baseAllWorkspaceResponse: WorkspacesResponse = {
  body: [
    {
      name: 'root-workspace',
      id: 'root-workspace-id',
      children: [
        {
          name: 'default-workspace',
          id: 'default-workspace-id',
          features: [],
          children: [
            {
              name: 'workspace-1',
              id: 'workspace-1-id',
              features: [{ name: 'feature-2', id: 'feature-2-id' }],
              children: [
                {
                  name: 'workspace-1-a',
                  id: 'workspace-1-a-id',
                  features: [{ name: 'feature-3', id: 'feature-3-id' }],
                  children: []
                }
              ]
            },
            {
              name: 'workspace-2',
              id: 'workspace-2-id',
              features: [{ name: 'feature-4', id: 'feature-4-id' }],
              children: [
                {
                  name: 'workspace-2-a',
                  id: 'workspace-2-a-id',
                  features: [{ name: 'feature-3', id: 'feature-3-id' }],
                  children: []
                }
              ]
            }
          ]
        }
      ],
      features: []
    }
  ]
};

async function loading() {
  const MIN = 50;
  const MAX = 2000;
  const delay = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
  await new Promise((resolve) => setTimeout(resolve, delay));
}

export async function baseResponseGenerator<
  T extends WorkspaceResponse | WorkspacesResponse | FeaturesResponse
>(username: string, api: SupportedAPIs): Promise<T> {
  await loading();

  // users with no_content get the minimum result
  const no_content = username.includes('no_content');

  switch (api) {
    case SupportedAPIs.SingleWorkspace:
      return (no_content ? minimumSingleWorkspaceResponse : baseSingleWorkspaceResponse) as T;
    case SupportedAPIs.AllWorkspaces:
      return (no_content ? minimumAllWorkspaceResponse : baseAllWorkspaceResponse) as T;
    case SupportedAPIs.AllFeatures:
      return (no_content ? minimumFeaturesResponse : baseFeaturesResponse) as T;
  }
}
