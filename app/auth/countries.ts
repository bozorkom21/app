export const countries = [
  { id: "AF", flag: "🇦🇫", name: "Afghanistan", code: "93", max: 9 },
  { id: "AR", flag: "🇦🇷", name: "Argentina", code: "54", max: 11 },
  { id: "AU", flag: "🇦🇺", name: "Australia", code: "61", max: 9 },
  { id: "BE", flag: "🇧🇪", name: "Belgium", code: "32", max: 9 },
  { id: "BR", flag: "🇧🇷", name: "Brazil", code: "55", max: 11 },
  { id: "BN", flag: "🇧🇳", name: "Brunei Darussalam", code: "673", max: 7 },
  { id: "KH", flag: "🇰🇭", name: "Camboja", code: "855", max: 10 },
  { id: "CM", flag: "🇨🇲", name: "Cameroon", code: "237", max: 9 },
  { id: "CA", flag: "🇨🇦", name: "Canada", code: "1", max: 10 },
  { id: "US", flag: "🇺🇸", name: "United States", code: "1", max: 10 },
  { id: "UZ", flag: "🇺🇿", name: "Uzbekistan", code: "998", max: 9 },
] as const;

export type Country = (typeof countries)[number];
export const defaultCountry: Country = countries[9];

export function phoneError(value: string, country: Country): string {
  if (!/^[0-9 ()-]+$/.test(value)) return "Enter a valid phone number";
  const digits = value.replace(/\D/g, "");
  if (digits.length > Math.min(country.max, 15 - country.code.length)) return "The number you entered is too long";
  if (digits.length < 4) return "Enter a valid phone number";
  return "";
}
