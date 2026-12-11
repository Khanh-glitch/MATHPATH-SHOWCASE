import { technicalInvalid, type ExactRationalInput, type TechnicalInvalid } from "./rational-contracts.ts";

export type NormalizedRational = {
  numerator: bigint;
  denominator: bigint;
};

export type RationalParseResult =
  | { ok: true; value: NormalizedRational }
  | { ok: false; error: TechnicalInvalid };

const integerPattern = /^[+-]?\d+$/;
const decimalPattern = /^([+-]?)(\d+)\.(\d+)$/;

function gcd(left: bigint, right: bigint): bigint {
  let a = left < 0n ? -left : left;
  let b = right < 0n ? -right : right;
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}

function normalize(numerator: bigint, denominator: bigint): NormalizedRational {
  const sign = denominator < 0n ? -1n : 1n;
  const divisor = gcd(numerator, denominator);
  return {
    numerator: (numerator * sign) / divisor,
    denominator: (denominator * sign) / divisor,
  };
}

function parseAtomicRational(value: string): NormalizedRational | null {
  if (integerPattern.test(value)) return { numerator: BigInt(value), denominator: 1n };

  const decimal = value.match(decimalPattern);
  if (!decimal) return null;
  const [, sign, whole, fraction] = decimal;
  const denominator = 10n ** BigInt(fraction.length);
  const magnitude = BigInt(`${whole}${fraction}`);
  return normalize(sign === "-" ? -magnitude : magnitude, denominator);
}

export function parseExactRational(input: unknown, field = "value"): RationalParseResult {
  if (typeof input !== "string") {
    return { ok: false, error: technicalInvalid("INVALID_RATIONAL", "Expected an exact rational string.", field) };
  }

  const source = input.trim();
  if (!source || source.length > 200) {
    return { ok: false, error: technicalInvalid("INVALID_RATIONAL", "Rational input is empty or too long.", field) };
  }

  const parts = source.split("/");
  if (parts.length > 2) {
    return { ok: false, error: technicalInvalid("INVALID_RATIONAL", "Rational input has an invalid fraction shape.", field) };
  }

  const numerator = parseAtomicRational(parts[0]);
  const denominator = parts.length === 2 ? parseAtomicRational(parts[1]) : { numerator: 1n, denominator: 1n };
  if (!numerator || !denominator) {
    return { ok: false, error: technicalInvalid("INVALID_RATIONAL", "Rational input is not an integer, finite decimal, or fraction.", field) };
  }
  if (denominator.numerator === 0n) {
    return { ok: false, error: technicalInvalid("ZERO_DENOMINATOR", "Rational denominator cannot be zero.", field) };
  }

  return {
    ok: true,
    value: normalize(
      numerator.numerator * denominator.denominator,
      numerator.denominator * denominator.numerator,
    ),
  };
}

export function exactRationalsEqual(left: ExactRationalInput, right: ExactRationalInput): boolean {
  const parsedLeft = parseExactRational(left);
  const parsedRight = parseExactRational(right);
  return parsedLeft.ok && parsedRight.ok
    && parsedLeft.value.numerator === parsedRight.value.numerator
    && parsedLeft.value.denominator === parsedRight.value.denominator;
}
