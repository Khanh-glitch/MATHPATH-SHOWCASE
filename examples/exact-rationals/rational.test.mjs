import test from 'node:test';
import assert from 'node:assert/strict';
import { parseExactRational, exactRationalsEqual } from './rational.ts';
test('common fractions, integer scale and decimals agree exactly', () => {
  for (const [l,r] of [['2/4','0.5'],['2.50','5/2'],['-3/6','1/-2'],['9007199254740993','9007199254740993/1'],['0.2/0.5','2/5']]) assert.equal(exactRationalsEqual(l,r),true);
  assert.equal(exactRationalsEqual('9007199254740993','9007199254740992'),false);
});
test('negative denominator normalizes and longest permitted input stays exact', () => {
  assert.deepEqual(parseExactRational('10/-4'),{ok:true,value:{numerator:-5n,denominator:2n}});
  const literal='9'.repeat(200);
  assert.deepEqual(parseExactRational(literal),{ok:true,value:{numerator:BigInt(literal),denominator:1n}});
});
test('rejects malformed and zero-denominator input', () => {
  for (const v of [0,'','1e-4','2/3/5','9'.repeat(201)]) assert.equal(parseExactRational(v).error.code,'INVALID_RATIONAL');
  assert.equal(parseExactRational('1/0').error.code,'ZERO_DENOMINATOR');
});
