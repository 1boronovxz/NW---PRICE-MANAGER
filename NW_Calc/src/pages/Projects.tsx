import { Link } from "react-router-dom";

export default function Projects() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr,1fr] gap-6">
      {/* ЛЕВАЯ КОЛОНКА — список проектов */}
      <section className="section">
        <div className="section-h">
          <div className="flex items-center gap-2">
            <button className="btn btn-dark">Активные</button>
            <button className="btn btn-ghost">Архив</button>
          </div>
          {/* место под фильтры/поиск позже */}
        </div>
        <div className="card-body">
          <div className="h-80 grid place-items-center text-neutral-500 border border-dashed rounded-lg bg-pattern">
            Таблица проектов — позже
          </div>
        </div>
      </section>

      {/* ПРАВАЯ КОЛОНКА — быстрые действия */}
      <aside className="space-y-4">
        <Link to="/" className="block section bg-rose-50/60">
          <div className="card-body">
            <div className="font-semibold">Новый проект</div>
            <div className="text-sm text-rose-700/80">Создать пустой расчёт</div>
          </div>
        </Link>

        <Link to="/price" className="block section bg-amber-50/60">
          <div className="card-body">
            <div className="font-semibold">База материалов</div>
            <div className="text-sm text-amber-700/80">Перейти к прайсу</div>
          </div>
        </Link>

        <div className="section opacity-60">
          <div className="card-body">
            <div className="font-semibold">DASHBOARD</div>
            <div className="text-sm text-neutral-600">в разработке</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
