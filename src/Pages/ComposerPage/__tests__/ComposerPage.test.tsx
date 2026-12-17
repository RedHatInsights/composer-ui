import { render, screen } from '@testing-library/react';
import ComposerPage from '../ComposerPage';
import { ManipulatableQueryWrapper } from '../../utils/testing/ManipulatableQueryWrapper';

const { ComponentWithQueryClient } = ManipulatableQueryWrapper(<ComposerPage />);

it('renders', async () => {
  render(<ComponentWithQueryClient />);

  expect(await screen.findByText('Workspaces')).toBeInTheDocument();
});
