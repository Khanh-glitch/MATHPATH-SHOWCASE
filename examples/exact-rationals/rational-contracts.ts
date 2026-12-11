export type ExactRationalInput = string;

export type TechnicalInvalidCode = "INVALID_RATIONAL" | "ZERO_DENOMINATOR";

export type TechnicalInvalid = {
  status: "TECHNICAL_INVALID";
  code: TechnicalInvalidCode;
  message: string;
  field?: string;
};

export function technicalInvalid(code: TechnicalInvalidCode, message: string, field?: string): TechnicalInvalid {
  return { status: "TECHNICAL_INVALID", code, message, ...(field ? { field } : {}) };
}
