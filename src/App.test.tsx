
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import * as api from './api';

jest.mock('./api');

const mockRates = { base:'GBP', date:'2025-10-28', rates: { GBP:1, USD:1.3, EUR:1.17 } };
const mockCurrencies = { GBP:'British Pound', USD:'US Dollar', EUR:'Euro' };

beforeEach(()=>{
  (api.fetchRates as jest.Mock).mockResolvedValue(mockRates);
  (api.fetchCurrencies as jest.Mock).mockResolvedValue(mockCurrencies);
});

test('full flow: convert, show result, switch', async ()=>{
  render(<App />);
  await waitFor(()=> expect(screen.getByText('Currency Converter')).toBeInTheDocument());
  const amt = screen.getByLabelText('amount') as HTMLInputElement;
  fireEvent.change(amt, { target: { value: '2' }});
  fireEvent.click(screen.getByLabelText('convert'));
  await waitFor(()=> expect(screen.getByTestId('result')).toBeInTheDocument());
  expect(screen.getByTestId('result')).toHaveTextContent('2 GBP =');
  fireEvent.click(screen.getByLabelText('switch'));
  expect(screen.queryByTestId('result')).toBeNull();
});
