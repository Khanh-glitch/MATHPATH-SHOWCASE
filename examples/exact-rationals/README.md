# Exact rational numbers

This example contains the number-normalization part of MathPath. It compares decimal and fraction inputs as ratios of integers rather than converting them to floating-point numbers: `"0.5"` and `"2/4"` normalize to the same value. Numerators and denominators use `BigInt`, so values above JavaScript’s safe integer limit still compare exactly.

This technical extract is not the learner app or the grading service. It contains no lessons, answer keys, learner records or services. The tests use only synthetic inputs.

## Run the example

Use Node.js 24 or newer. No server, packages or credentials are needed.

```sh
node --test examples/exact-rationals/rational.test.mjs
node examples/exact-rationals/build.mjs
```

```js
import { parseExactRational, exactRationalsEqual } from './examples/exact-rationals/dist/rational.mjs'

parseExactRational('2.50') // { ok: true, value: { numerator: 5n, denominator: 2n } }
exactRationalsEqual('0.5', '2/4') // true
```
