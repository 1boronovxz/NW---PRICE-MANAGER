import type { Category, PriceDB, PriceItem } from "./types";

const uid = () => Math.random().toString(36).slice(2, 10);
const now = () => new Date().toISOString();

export const seedCategories: Category[] = [
  { id: uid(), name: "ЛДСП", kind: "material", order: 1, active: true },
  { id: uid(), name: "МДФ",  kind: "material", order: 2, active: true },
  { id: uid(), name: "ХДФ",  kind: "material", order: 3, active: true },
  { id: uid(), name: "Кромка", kind: "material", order: 4, active: true },
  { id: uid(), name: "Столешница", kind: "material", order: 5, active: true },

  { id: uid(), name: "Петли", kind: "fitting", order: 101, active: true },
  { id: uid(), name: "Ящики/направляющие", kind: "fitting", order: 102, active: true },
];

export const seedItems = (cats: Category[]): PriceItem[] => {
  const id = (name: string) => cats.find(c => c.name === name)?.id || "";
  const row = (cat: string, name: string, unit: string, isK = true): PriceItem => ({
    id: uid(), categoryId: id(cat), name, unit, unitPrice: 0, isKApplicable: isK, active: true, updatedAt: now(),
  });

  return [
    row("ЛДСП", "Lamarty / Томск / Югра (общая)", "лист"),
    row("ЛДСП", "Egger — корпусный", "лист"),
    row("МДФ", "МДФ Россия 16 мм", "лист"),
    row("ХДФ", "Россия 2500×2070", "лист"),
    row("Кромка", "Egger 0.8×19", "метр", false),
    row("Столешница", "Скиф/Кедр 38 мм · 3000×600", "шт.", false),

    row("Петли", "Blum — Blumotion 110°", "шт.", false),
    row("Ящики/направляющие", "Blum Tandem — НД 400–500 (полное)", "компл.", false),
  ];
};

export const initialDB = (): PriceDB => ({
  schemaVersion: 1,
  categories: seedCategories,
  items: seedItems(seedCategories),
});
