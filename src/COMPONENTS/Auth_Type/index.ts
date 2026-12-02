import type { ClipboardEvent, FormEvent, KeyboardEvent } from "react";

export type AuthFormSubmitHandler = (
  event: FormEvent<HTMLFormElement>,
) => void;
export type CountryNames = Record<string, string>;
export type OtpDigits = string[];
export type OtpInputChangeHandler = (index: number, value: string) => void;
export type OtpInputKeyDownHandler = (
  index: number,
  event: KeyboardEvent<HTMLInputElement>,
) => void;
export type OtpInputPasteHandler = (
  event: ClipboardEvent<HTMLInputElement>,
) => void;
export type OtpInputRefs = Array<HTMLInputElement | null>;
export type PasswordRequirement = {
  label: string;
  isMet: boolean;
};
export type Role = "student" | "educator" | "institution";
