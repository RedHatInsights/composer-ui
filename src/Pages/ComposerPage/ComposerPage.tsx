import { Content, PageSection, Spinner } from '@patternfly/react-core';
import PageHeader from '@redhat-cloud-services/frontend-components/PageHeader/PageHeader';
import { useWorkspaces } from '../../hooks/api/useWorkspaces';
import { WorkspaceWithChildren } from '../../utils/mocks';

const ComposerPage = () => {
  const { data, isPending } = useWorkspaces();

  const Workspace = ({ workspace }: { workspace: WorkspaceWithChildren }) => {
    return (
      <>
        <Content component="p">{workspace.name}</Content>
        {workspace.children.length > 0 &&
          workspace.children.map((ws) => <Workspace key={ws.id} workspace={ws} />)}
      </>
    );
  };

  return (
    <>
      {isPending && <Spinner />}
      {!isPending && (
        <>
          <PageHeader>
            <Content component="h1">Workspaces</Content>
          </PageHeader>
          <PageSection>
            <Content component="p">Hello, subscription composer!</Content>
            {data?.body.map((ws) => (
              <Workspace key={ws.id} workspace={ws} />
            ))}
          </PageSection>
        </>
      )}
    </>
  );
};

export default ComposerPage;
