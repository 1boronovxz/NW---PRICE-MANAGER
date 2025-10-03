export default function Calculator() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* ЛЕВАЯ КОЛОНКА — Материалы */}
      <section className="section">
        <div className="section-h">
          <h2 className="font-semibold">Материалы</h2>
          <button className="btn btn-ghost">+ Материал</button>
        </div>
        <div className="card-body">
          <div className="h-64 grid place-items-center text-neutral-500 border border-dashed rounded-lg bg-pattern">
            Таблица материалов (позже)
          </div>
        </div>
      </section>

      {/* ПРАВАЯ КОЛОНКА */}
      <section className="space-y-6">
        {/* Фурнитура */}
        <div className="section">
          <div className="section-h">
            <h2 className="font-semibold">Фурнитура</h2>
            <button className="btn btn-ghost">+ Фурнитура</button>
          </div>
          <div className="card-body">
            <div className="h-44 grid place-items-center text-neutral-500 border border-dashed rounded-lg bg-pattern">
              Таблица фурнитуры (позже)
            </div>
          </div>
        </div>

        {/* Услуги */}
        <div className="section">
          <div className="section-h">
            <h2 className="font-semibold">Услуги</h2>
          </div>
          <div className="card-body">
            <div className="h-28 grid place-items-center text-neutral-500 border border-dashed rounded-lg bg-pattern">
              Автосчёт услуг (позже)
            </div>
          </div>
        </div>

        {/* Накладные и агентские */}
        <div className="section">
          <div className="section-h">
            <h2 className="font-semibold">Накладные и агентские</h2>
          </div>
          <div className="card-body grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="text-sm text-neutral-600">
              Накладные, ₸
              <input className="input mt-1" type="number" defaultValue={0} />
            </label>
            <label className="text-sm text-neutral-600">
              Агентские, ₸ (или % — позже)
              <input className="input mt-1" type="number" defaultValue={0} />
            </label>
          </div>
        </div>
      </section>
    </div>
  );
}
