
import { isValidNumber } from './utils';

describe('isValidNumber', ()=>{
  it('accepts integers', ()=> expect(isValidNumber('123')).toBe(true));
  it('accepts floats', ()=> expect(isValidNumber('12.34')).toBe(true));
  it('rejects bad numbers', ()=> expect(isValidNumber('100.0.0')).toBe(false));
  it('rejects letters', ()=> expect(isValidNumber('abc')).toBe(false));
});
