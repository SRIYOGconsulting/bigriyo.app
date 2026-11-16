export interface ValidationRule {
  dialCode: string;
  numLength: number;
  numPattern: RegExp;
}
