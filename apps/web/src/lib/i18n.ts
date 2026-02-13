export const dictionaries = {
  en: { hero: "Construction materials marketplace", subtitle: "Multi-supplier procurement with logistics intelligence" },
  ro: { hero: "Marketplace de materiale de construcții", subtitle: "Achiziții multi-furnizor cu logistică inteligentă" },
  ru: { hero: "Маркетплейс строительных материалов", subtitle: "Мультивендорные закупки с логистикой" }
};

export type Locale = keyof typeof dictionaries;
