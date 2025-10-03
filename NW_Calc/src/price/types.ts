export type Kind = "material" | "fitting";

export type Category = {
  id: string;
  name: string;       // ЛДСП, Петли, …
  kind: Kind;
  order: number;
  active: boolean;
};

export type PriceItem = {
  id: string;
  categoryId: string;
  name: string;       // Egger корпусной, Blum 110° …
  unit: string;       // лист | метр | шт. …
  unitPrice: number;  // ₸
  isKApplicable: boolean; // участвует в K-факторе
  active: boolean;
  updatedAt: string;  // ISO
};

export type PriceDB = {
  schemaVersion: number;
  categories: Category[];
  items: PriceItem[];
};
