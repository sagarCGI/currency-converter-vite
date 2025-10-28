
import { render, screen, fireEvent } from '@testing-library/react';
import CurrencyDropdown from './CurrencyDropdown';
import React, { act } from 'react';

const currencies = { GBP: 'British Pound', USD: 'US Dollar', EUR: 'Euro' };

test('renders and opens dropdown, searches and selects', async () => {
  const onChange = jest.fn();

  await act(async () => {
    render(<CurrencyDropdown currencies={currencies} value="GBP" onChange={onChange} label="From" />);
  });

  const btn = screen.getByRole('button');
  await act(async () => {
    fireEvent.click(btn);
  });

  const input = screen.getByLabelText('search-From');
  fireEvent.change(input, { target: { value: 'usd' } });

  expect(screen.getByText('USD')).toBeInTheDocument();

  await act(async () => {
    fireEvent.click(screen.getByText('USD'));
  });

  expect(onChange).toHaveBeenCalledWith('USD');
});
