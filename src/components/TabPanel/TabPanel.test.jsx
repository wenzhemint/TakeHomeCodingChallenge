import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { TabPanel } from './TabPanel.jsx';

const testTabs = [
  {
    id: 'first',
    label: 'First tab',
    heading: 'First heading',
    paragraph: 'First paragraph content.',
  },
  {
    id: 'second',
    label: 'Second tab',
    heading: 'Second heading',
    paragraph: 'Second paragraph content.',
  },
];

afterEach(() => {
  cleanup();
});

describe('TabPanel', () => {
  it('renders the default selected tab content', () => {
    render(<TabPanel tabs={testTabs} defaultTabId="second" />);

    expect(screen.getByRole('tab', { name: 'Second tab' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('heading', { name: 'Second heading' })).toBeInTheDocument();
    expect(screen.getByText('Second paragraph content.')).toBeInTheDocument();
  });

  it('switches heading and paragraph when a different tab is selected', async () => {
    const user = userEvent.setup();
    render(<TabPanel tabs={testTabs} defaultTabId="first" />);

    await user.click(screen.getByRole('tab', { name: 'Second tab' }));

    expect(screen.getByRole('tab', { name: 'Second tab' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('heading', { name: 'Second heading' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'First heading' })).not.toBeInTheDocument();
  });
});
