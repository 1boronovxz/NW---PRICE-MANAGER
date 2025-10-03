import { useMemo, useState, useEffect } from "react";
import { usePriceList } from "../price/usePriceList";

export default function PriceList() {
  const { loading, categories, items, catMap, addItem, updateItem, archiveItem, restoreItem } = usePriceList();

  const [kind, setKind] = useState<"material" | "fitting">("material");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<string>("all");

  // список категорий для текущего вида (материалы/фурнитура)
  const cats = useMemo(
    () => categories.filter((c) => c.active && c.kind === kind),
    [categories, kind]
  );

  // когда переключаем Материалы/Фурнитура — сбрасываем выбранную категорию
  useEffect(() => {
    setCatFilter("all");
  }, [kind]);

  const activeRows = useMemo(
    () =>
      items
        .filter((i) => i.active && catMap[i.categoryId]?.kind === kind)
        .filter((i) => catFilter === "all" || i.categoryId === catFilter)
        .filter(
          (i) =>
            !search ||
            i.name.toLowerCase().includes(search.toLowerCase()) ||
            catMap[i.categoryId]?.name.toLowerCase().includes(search.toLowerCase())
        )
        .sort(
          (a, b) =>
            (catMap[a.categoryId]?.order ?? 0) - (catMap[b.categoryId]?.order ?? 0)
        ),
    [items, catMap, kind, search, catFilter]
  );

  const archivedRows = useMemo(
    () => items.filter((i) => !i.active && catMap[i.categoryId]?.kind === kind),
    [items, catMap, kind]
  );

  if (loading) return <div>Загрузка прайса…</div>;

  return (
    <div className="mx-auto w-full max-w-5xl xl:max-w-6xl">
      <div className="section">
        {/* верхняя панель */}
        <div className="section-h">
          <div className="flex gap-2">
            <button
              onClick={() => setKind("material")}
              className={`btn ${kind === "material" ? "btn-dark" : "btn-ghost"}`}
            >
              Материалы
            </button>
            <button
              onClick={() => setKind("fitting")}
              className={`btn ${kind === "fitting" ? "btn-dark" : "btn-ghost"}`}
            >
              Фурнитура
            </button>
          </div>
          <input
            className="input w-60"
            placeholder="Поиск…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="card-body">
          {/* вкладки категорий */}
          <div className="overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              <button
                onClick={() => setCatFilter("all")}
                className={`btn ${catFilter === "all" ? "btn-dark" : "btn-ghost"}`}
              >
                Все
              </button>
              {cats.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCatFilter(c.id)}
                  className={`btn ${catFilter === c.id ? "btn-dark" : "btn-ghost"}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* таблица */}
          <div className="mt-4 overflow-auto">
            <table className="w-full text-sm">
              <thead className="th-sticky">
                <tr>
                  <th className="p-2 text-left">Категория</th>
                  <th className="p-2 text-left">Наименование</th>
                  <th className="p-2 text-left">Ед.</th>
                  <th className="p-2 text-left">K</th>
                  <th className="p-2 text-right">Цена, ₸</th>
                  <th className="p-2 text-right">Действия</th>
                </tr>
              </thead>
              <tbody>
                {activeRows.map((i) => (
                  <tr key={i.id} className="border-b">
                    <td className="p-2">{catMap[i.categoryId]?.name}</td>
                    <td className="p-2">{i.name}</td>
                    <td className="p-2">
                      <input
                        className="input w-24"
                        value={i.unit}
                        onChange={(e) => updateItem(i.id, { unit: e.target.value })}
                      />
                    </td>
                    <td className="p-2">{i.isKApplicable ? "Да" : "Нет"}</td>
                    <td className="p-2 text-right">
                      <InlineNumber
                        value={i.unitPrice}
                        onChange={(v) => updateItem(i.id, { unitPrice: v })}
                      />
                    </td>
                    <td className="p-2 text-right">
                      <button
                        className="btn btn-danger"
                        onClick={() => {
                          if (confirm("Вы точно хотите архивировать эту позицию?"))
                            archiveItem(i.id);
                        }}
                      >
                        Архив
                      </button>
                    </td>
                  </tr>
                ))}

                {/* строка добавления */}
                <NewRow
                  cats={cats}
                  onAdd={(x) =>
                    addItem({
                      ...x,
                      // isKApplicable оставляем из формы
                    })
                  }
                />

                {/* архив */}
                <tr>
                  <td colSpan={6} className="p-2">
                    {archivedRows.length > 0 && (
                      <details>
                        <summary className="cursor-pointer text-blue-600">
                          Показать архив ({archivedRows.length})
                        </summary>
                        <div className="mt-2 space-y-1">
                          {archivedRows.map((r) => (
                            <div key={r.id} className="flex items-center justify-between">
                              <div className="text-sm">
                                {catMap[r.categoryId]?.name} — {r.name}
                              </div>
                              <button
                                className="btn btn-ghost"
                                onClick={() => restoreItem(r.id)}
                              >
                                Восстановить
                              </button>
                            </div>
                          ))}
                        </div>
                      </details>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>{/* card-body */}
      </div>{/* section */}
    </div>
  );
}

function InlineNumber({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [v, setV] = useState(String(value ?? 0));
  return (
    <input
      className="input-num w-28"
      value={v}
      onChange={(e) => setV(e.target.value)}
      onBlur={() => onChange(parseFloat(v) || 0)}
    />
  );
}

function NewRow({
  cats,
  onAdd,
}: {
  cats: { id: string; name: string }[];
  onAdd: (x: {
    categoryId: string;
    name: string;
    unit: string;
    unitPrice: number;
    isKApplicable: boolean;
  }) => void;
}) {
  const [categoryId, setCategoryId] = useState("");
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("шт.");
  const [price, setPrice] = useState(0);
  const [isK, setIsK] = useState(true);

  return (
    <tr>
      <td className="p-2">
        <select
          className="input w-48"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">— категория —</option>
          {cats.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </td>
      <td className="p-2">
        <input
          className="input w-full"
          placeholder="Наименование"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </td>
      <td className="p-2">
        <input
          className="input w-24"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        />
      </td>
      <td className="p-2">
        <input
          type="checkbox"
          checked={isK}
          onChange={(e) => setIsK(e.target.checked)}
        />
      </td>
      <td className="p-2 text-right">
        <InlineNumber value={price} onChange={setPrice} />
      </td>
      <td className="p-2 text-right">
        <button
          className="btn btn-ghost"
          onClick={() => {
            if (!categoryId || !name) return;
            onAdd({
              categoryId,
              name,
              unit,
              unitPrice: price,
              isKApplicable: isK,
            });
            setName("");
            setPrice(0);
          }}
        >
          + Добавить
        </button>
      </td>
    </tr>
  );
}
