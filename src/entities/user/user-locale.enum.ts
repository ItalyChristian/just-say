export enum UserLocale {
  EN_US = "en-US",
  PT_BR = "pt-BR",
  PT_PT = "pt-PT",
}

export const TIMEZONE_ABBREVIATIONS: Record<string, string> = {
  "America/Sao_Paulo": "BRT",
  "America/Manaus": "AMT",
  "America/Recife": "BRT",
  "America/Chicago": "CST",
  "Europe/Lisbon": "WET", // Horário de inverno; WEST no verão
};

export const TIMEZONE_CITY_NAMES: Record<string, string> = {
  "America/Sao_Paulo": "Brasília",
  "America/Manaus": "Manaus",
  "America/Recife": "Recife",
  "America/Chicago": "Chicago",
  "Europe/Lisbon": "Lisboa",
};
