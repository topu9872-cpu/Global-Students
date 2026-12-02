import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";

export const COUNTRIES = getCountries()
  .map((country: CountryCode) => ({
    country,
    code: `+${getCountryCallingCode(country)}`,
  }))
  .sort((a, b) => (a.country < b.country ? -1 : a.country > b.country ? 1 : 0));

export const getCountryFlag = (country: string): string =>
  String.fromCodePoint(
    ...[...country].map((character) => character.charCodeAt(0) + 127397),
  );

const EMPTY_COUNTRY_NAMES: Record<string, string> = {};

export const subscribeToCountryNames = () => () => {};
export const getServerCountryNames = () => EMPTY_COUNTRY_NAMES;

let countryNamesSnapshot: Record<string, string> | undefined;

export const getCountryNames = (): Record<string, string> => {
  if (!countryNamesSnapshot) {
    const displayNames = new Intl.DisplayNames(["en"], {
      type: "region",
    });

    countryNamesSnapshot = COUNTRIES.reduce<Record<string, string>>(
      (names, { country }) => {
        names[country] = displayNames.of(country) || country;
        return names;
      },
      {},
    );
  }

  return countryNamesSnapshot;
};