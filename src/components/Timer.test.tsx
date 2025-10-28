import { render, screen, act } from '@testing-library/react';
import Timer from './Timer';
import React from 'react';

jest.useFakeTimers();

test('timer counts down and calls onExpire', () => {
  const onExpire = jest.fn();

  act(() => {
    render(<Timer seconds={3} onExpire={onExpire} />);
  });

  expect(screen.getByRole('timer')).toHaveTextContent('00:03');

  act(() => {
    jest.advanceTimersByTime(1000);
  });
  expect(screen.getByRole('timer')).toHaveTextContent('00:02');

  act(() => {
    jest.advanceTimersByTime(2000);
  });

  act(() => {
    jest.runOnlyPendingTimers();
  });

  expect(onExpire).toHaveBeenCalledTimes(1);
});
