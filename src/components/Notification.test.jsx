import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Notification } from '../components/Notification';
import { renderWithLibrary, createTestState } from '../test/testUtils';

describe('Notification Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it('should not render when there is no notification', () => {
    renderWithLibrary(<Notification />, { 
      initialState: createTestState({ notification: null }) 
    });

    expect(screen.queryByTestId('notification')).not.toBeInTheDocument();
  });

  it('should render success notification', () => {
    const notification = { type: 'success', message: 'Book borrowed successfully!' };
    renderWithLibrary(<Notification />, { 
      initialState: createTestState({ notification }) 
    });

    expect(screen.getByTestId('notification')).toBeInTheDocument();
    expect(screen.getByText('Book borrowed successfully!')).toBeInTheDocument();
  });

  it('should render error notification', () => {
    const notification = { type: 'error', message: 'Something went wrong' };
    renderWithLibrary(<Notification />, { 
      initialState: createTestState({ notification }) 
    });

    expect(screen.getByTestId('notification')).toHaveClass('error');
  });

  it('should have correct role for accessibility', () => {
    const notification = { type: 'success', message: 'Test' };
    renderWithLibrary(<Notification />, { 
      initialState: createTestState({ notification }) 
    });

    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('should render close button', () => {
    const notification = { type: 'success', message: 'Test' };
    renderWithLibrary(<Notification />, { 
      initialState: createTestState({ notification }) 
    });

    expect(screen.getByRole('button', { name: /close/i })).toBeInTheDocument();
  });
});
