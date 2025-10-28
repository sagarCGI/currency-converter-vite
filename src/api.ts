
import axios from 'axios';

export const RATES_API = 'https://api.exchangerate-api.com/v4/latest/GBP';
export const CURRENCIES_API = 'https://openexchangerates.org/api/currencies.json';
export const FLAG_API = 'https://flagcdn.com/w40/';

export async function fetchRates(){
  const res = await axios.get(RATES_API);
  return res.data;
}
export async function fetchCurrencies(){
  const res = await axios.get(CURRENCIES_API);
  return res.data;
}
