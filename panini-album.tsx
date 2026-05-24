import React, { useState, useEffect, useMemo, useRef } from "react";

/**
 * Álbum de Figurinhas Panini
 * App infantil, simples e colorido. Salva tudo no localStorage.
 * Sem login, sem backend, sem APIs externas.
 *
 * Status de cada figurinha:
 *   0 = faltando
 *   1 = tenho
 *   2 = repetida
 *
 * Estrutura de dados em localStorage:
 *   {
 *     countries: [{ id, name, flag, start, end }, ...],
 *     stickers: { [countryId]: { [number]: 0|1|2 } }
 *   }
 */

// ---------- Constantes ----------

const STORAGE_KEY = "panini-album-v1";

const STATUS = {
  MISSING: 0,
  HAVE: 1,
  DUPLICATE: 2,
} as const;

type StatusValue = 0 | 1 | 2;

interface Country {
  id: string;
  name: string;
  flag: string;
  start: number;
  end: number;
}

interface AlbumData {
  countries: Country[];
  stickers: Record<string, Record<string, StatusValue>>;
}

const DEFAULT_COUNTRIES: Country[] = [
  { id: "brasil", name: "Brasil", flag: "🇧🇷", start: 1, end: 20 },
  { id: "argentina", name: "Argentina", flag: "🇦🇷", start: 1, end: 20 },
  { id: "franca", name: "França", flag: "🇫🇷", start: 1, end: 20 },
  { id: "italia", name: "Itália", flag: "🇮🇹", start: 1, end: 20 },
  { id: "alemanha", name: "Alemanha", flag: "🇩🇪", start: 1, end: 20 },
  { id: "espanha", name: "Espanha", flag: "🇪🇸", start: 1, end: 20 },
  { id: "inglaterra", name: "Inglaterra", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", start: 1, end: 20 },
  { id: "portugal", name: "Portugal", flag: "🇵🇹", start: 1, end: 20 },
  { id: "japao", name: "Japão", flag: "🇯🇵", start: 1, end: 20 },
  { id: "estados-unidos", name: "Estados Unidos", flag: "🇺🇸", start: 1, end: 20 },
];

// ---------- Utilidades ----------

function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function loadData(): AlbumData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { countries: DEFAULT_COUNTRIES, stickers: {} };
    }
    const parsed = JSON.parse(raw) as AlbumData;
    if (!parsed.countries || !parsed.stickers) {
      return { countries: DEFAULT_COUNTRIES, stickers: {} };
    }
    return parsed;
  } catch {
    return { countries: DEFAULT_COUNTRIES, stickers: {} };
  }
}

function saveData(data: AlbumData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignora erros de quota
  }
}

function countryStats(country: Country, stickers: Record<string, StatusValue> = {}) {
  const total = country.end - country.start + 1;
  let have = 0;
  let duplicate = 0;
  for (let n = country.start; n <= country.end; n++) {
    const s = stickers[String(n)] ?? STATUS.MISSING;
    if (s === STATUS.HAVE) have++;
    if (s === STATUS.DUPLICATE) {
      have++;
      duplicate++;
    }
  }
  const missing = total - have;
  const percent = total > 0 ? Math.round((have / total) * 100) : 0;
  return { total, have, missing, duplicate, percent };
}

// ---------- Componentes pequenos ----------

function ProgressBar({ percent, color = "bg-emerald-500" }: { percent: number; color?: string }) {
  return (
    <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} transition-all duration-500 rounded-full`}
        style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
      />
    </div>
  );
}

function StatPill({
  label,
  value,
  color,
}: {
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <div className={`flex flex-col items-center justify-center px-3 py-2 rounded-2xl ${color}`}>
      <span className="text-2xl font-extrabold leading-none">{value}</span>
      <span className="text-xs font-semibold opacity-80 mt-1">{label}</span>
    </div>
  );
}

function BigButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  className?: string;
  type?: "button" | "submit";
}) {
  const base =
    "px-5 py-3 rounded-2xl font-bold text-base shadow-md active:scale-95 transition-all select-none";
  const styles: Record<string, string> = {
    primary: "bg-indigo-500 hover:bg-indigo-600 text-white",
    secondary: "bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200",
    danger: "bg-rose-500 hover:bg-rose-600 text-white",
    ghost: "bg-transparent hover:bg-slate-100 text-slate-700",
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}

// ---------- Modais ----------

function Modal({
  open,
  onClose,
  children,
  title,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-3">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-5 sm:p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-slate-800">{title}</h2>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 text-xl font-bold"
            aria-label="Fechar"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ---------- App principal ----------

export default function PaniniAlbum() {
  const [data, setData] = useState<AlbumData>(() => loadData());
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "missing" | "have" | "duplicate">("all");
  const [search, setSearch] = useState("");
  const [showAddCountry, setShowAddCountry] = useState(false);
  const [editingCountry, setEditingCountry] = useState<Country | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [deleteCountryId, setDeleteCountryId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [celebratedCountries, setCelebratedCountries] = useState<Set<string>>(new Set());
  const importFileRef = useRef<HTMLInputElement>(null);

  // Salva no localStorage a cada mudança
  useEffect(() => {
    saveData(data);
  }, [data]);

  // Toast some sozinho
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  // Detecta país recém-completado e comemora
  useEffect(() => {
    for (const country of data.countries) {
      const stats = countryStats(country, data.stickers[country.id]);
      if (stats.percent === 100 && stats.total > 0 && !celebratedCountries.has(country.id)) {
        setCelebratedCountries((prev) => new Set(prev).add(country.id));
        setToast(`🏆 Parabéns! Você completou ${country.name}!`);
      }
      if (stats.percent < 100 && celebratedCountries.has(country.id)) {
        setCelebratedCountries((prev) => {
          const next = new Set(prev);
          next.delete(country.id);
          return next;
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  // ---------- Estatísticas gerais ----------

  const overall = useMemo(() => {
    let total = 0;
    let have = 0;
    let duplicate = 0;
    for (const country of data.countries) {
      const s = countryStats(country, data.stickers[country.id]);
      total += s.total;
      have += s.have;
      duplicate += s.duplicate;
    }
    const missing = total - have;
    const percent = total > 0 ? Math.round((have / total) * 100) : 0;
    return { total, have, missing, duplicate, percent };
  }, [data]);

  // ---------- Ações ----------

  function cycleSticker(countryId: string, num: number) {
    setData((prev) => {
      const current = prev.stickers[countryId]?.[String(num)] ?? STATUS.MISSING;
      const next: StatusValue = ((current + 1) % 3) as StatusValue;
      const countrySticks = { ...(prev.stickers[countryId] ?? {}) };
      if (next === STATUS.MISSING) {
        delete countrySticks[String(num)];
      } else {
        countrySticks[String(num)] = next;
      }
      return {
        ...prev,
        stickers: { ...prev.stickers, [countryId]: countrySticks },
      };
    });
  }

  function addCountry(name: string, start: number, end: number, flag: string) {
    const baseId = slugify(name);
    let id = baseId;
    let i = 2;
    while (data.countries.some((c) => c.id === id)) {
      id = `${baseId}-${i++}`;
    }
    setData((prev) => ({
      ...prev,
      countries: [...prev.countries, { id, name, flag, start, end }],
    }));
    setToast(`País "${name}" adicionado! 🌎`);
  }

  function updateCountry(id: string, name: string, start: number, end: number, flag: string) {
    setData((prev) => ({
      ...prev,
      countries: prev.countries.map((c) =>
        c.id === id ? { ...c, name, start, end, flag } : c
      ),
    }));
    setToast("País atualizado!");
  }

  function deleteCountry(id: string) {
    setData((prev) => {
      const { [id]: _removed, ...rest } = prev.stickers;
      return {
        countries: prev.countries.filter((c) => c.id !== id),
        stickers: rest,
      };
    });
    if (selectedCountryId === id) setSelectedCountryId(null);
    setToast("País removido.");
  }

  function resetAlbum() {
    setData({ countries: DEFAULT_COUNTRIES, stickers: {} });
    setCelebratedCountries(new Set());
    setSelectedCountryId(null);
    setShowResetConfirm(false);
    setToast("Álbum zerado!");
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `album-figurinhas-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setToast("Dados exportados! 📦");
  }

  function importData(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = String(e.target?.result ?? "");
        const parsed = JSON.parse(text) as AlbumData;
        if (!parsed.countries || !parsed.stickers) {
          throw new Error("Arquivo inválido");
        }
        setData(parsed);
        setCelebratedCountries(new Set());
        setToast("Dados importados! ✨");
      } catch {
        setToast("Erro ao importar arquivo 😕");
      }
    };
    reader.readAsText(file);
  }

  // ---------- Render ----------

  const selectedCountry = data.countries.find((c) => c.id === selectedCountryId) ?? null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-indigo-50 to-pink-50 text-slate-800">
      <div className="max-w-3xl mx-auto p-4 sm:p-6 pb-24">
        {!selectedCountry ? (
          <HomeView
            data={data}
            overall={overall}
            onSelect={(id) => setSelectedCountryId(id)}
            onAdd={() => setShowAddCountry(true)}
            onEdit={(c) => setEditingCountry(c)}
            onDelete={(id) => setDeleteCountryId(id)}
            onExport={exportData}
            onImport={() => importFileRef.current?.click()}
            onReset={() => setShowResetConfirm(true)}
          />
        ) : (
          <CountryView
            country={selectedCountry}
            stickers={data.stickers[selectedCountry.id] ?? {}}
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            onCycle={(n) => cycleSticker(selectedCountry.id, n)}
            onBack={() => {
              setSelectedCountryId(null);
              setSearch("");
              setFilter("all");
            }}
          />
        )}
      </div>

      {/* Input invisível para importar */}
      <input
        ref={importFileRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) importData(f);
          e.target.value = "";
        }}
      />

      {/* Modais */}
      <CountryFormModal
        open={showAddCountry}
        onClose={() => setShowAddCountry(false)}
        onSave={(name, start, end, flag) => {
          addCountry(name, start, end, flag);
          setShowAddCountry(false);
        }}
      />

      <CountryFormModal
        open={!!editingCountry}
        country={editingCountry}
        onClose={() => setEditingCountry(null)}
        onSave={(name, start, end, flag) => {
          if (editingCountry) updateCountry(editingCountry.id, name, start, end, flag);
          setEditingCountry(null);
        }}
      />

      <Modal
        open={!!deleteCountryId}
        onClose={() => setDeleteCountryId(null)}
        title="Apagar país?"
      >
        <p className="text-slate-600 mb-5">
          Tem certeza que quer apagar este país? Todas as figurinhas dele serão perdidas.
        </p>
        <div className="flex gap-3 justify-end">
          <BigButton variant="secondary" onClick={() => setDeleteCountryId(null)}>
            Cancelar
          </BigButton>
          <BigButton
            variant="danger"
            onClick={() => {
              if (deleteCountryId) deleteCountry(deleteCountryId);
              setDeleteCountryId(null);
            }}
          >
            Apagar
          </BigButton>
        </div>
      </Modal>

      <Modal open={showResetConfirm} onClose={() => setShowResetConfirm(false)} title="Zerar o álbum?">
        <p className="text-slate-600 mb-2 font-semibold">Atenção! Esta ação não pode ser desfeita.</p>
        <p className="text-slate-600 mb-5">
          Todas as suas figurinhas e países serão apagados e voltarão ao padrão.
        </p>
        <div className="flex gap-3 justify-end">
          <BigButton variant="secondary" onClick={() => setShowResetConfirm(false)}>
            Cancelar
          </BigButton>
          <BigButton variant="danger" onClick={resetAlbum}>
            Sim, zerar tudo
          </BigButton>
        </div>
      </Modal>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-5 py-3 rounded-full shadow-2xl text-sm font-semibold z-50 animate-bounce-once">
          {toast}
        </div>
      )}

      <style>{`
        @keyframes bounceOnce {
          0% { transform: translate(-50%, 30px); opacity: 0; }
          50% { transform: translate(-50%, -6px); opacity: 1; }
          100% { transform: translate(-50%, 0); opacity: 1; }
        }
        .animate-bounce-once { animation: bounceOnce 0.4s ease-out; }
      `}</style>
    </div>
  );
}

// ---------- Tela inicial ----------

function HomeView({
  data,
  overall,
  onSelect,
  onAdd,
  onEdit,
  onDelete,
  onExport,
  onImport,
  onReset,
}: {
  data: AlbumData;
  overall: { total: number; have: number; missing: number; duplicate: number; percent: number };
  onSelect: (id: string) => void;
  onAdd: () => void;
  onEdit: (c: Country) => void;
  onDelete: (id: string) => void;
  onExport: () => void;
  onImport: () => void;
  onReset: () => void;
}) {
  return (
    <>
      <header className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-600 drop-shadow-sm">
          Álbum de Figurinhas
        </h1>
        <p className="text-slate-500 mt-1 text-sm">Marque suas figurinhas e complete o álbum!</p>
      </header>

      {/* Resumo geral */}
      <div className="bg-white rounded-3xl shadow-lg p-5 mb-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          <StatPill label="Total" value={overall.total} color="bg-indigo-100 text-indigo-700" />
          <StatPill label="✅ Tenho" value={overall.have} color="bg-emerald-100 text-emerald-700" />
          <StatPill label="Faltam" value={overall.missing} color="bg-slate-100 text-slate-600" />
          <StatPill label="⭐ Repetidas" value={overall.duplicate} color="bg-amber-100 text-amber-700" />
        </div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-slate-700">Progresso geral</span>
          <span className="text-lg font-extrabold text-emerald-600">{overall.percent}%</span>
        </div>
        <ProgressBar percent={overall.percent} />
      </div>

      {/* Lista de países */}
      <h2 className="text-xl font-extrabold text-slate-700 mb-3 px-1">🌎 Países</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {data.countries.map((country) => {
          const stats = countryStats(country, data.stickers[country.id]);
          const complete = stats.percent === 100 && stats.total > 0;
          return (
            <div
              key={country.id}
              className={`bg-white rounded-3xl shadow-md p-4 transition-all ${
                complete ? "ring-4 ring-amber-300" : ""
              }`}
            >
              <button
                onClick={() => onSelect(country.id)}
                className="w-full text-left active:scale-[0.98] transition-transform"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-3xl shrink-0">{country.flag}</span>
                    <span className="text-lg font-extrabold text-slate-800 truncate">
                      {country.name}
                    </span>
                    {complete && <span className="text-xl">🏆</span>}
                  </div>
                  <span className="text-sm font-bold text-emerald-600 shrink-0 ml-2">
                    {stats.percent}%
                  </span>
                </div>
                <div className="flex gap-2 text-xs font-semibold mb-2 flex-wrap">
                  <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                    ✅ {stats.have}/{stats.total}
                  </span>
                  <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                    Faltam {stats.missing}
                  </span>
                  {stats.duplicate > 0 && (
                    <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
                      ⭐ {stats.duplicate}
                    </span>
                  )}
                </div>
                <ProgressBar percent={stats.percent} />
              </button>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => onEdit(country)}
                  className="flex-1 text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 py-2 rounded-xl"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(country.id)}
                  className="flex-1 text-sm font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 py-2 rounded-xl"
                >
                  Apagar
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ações */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <BigButton onClick={onAdd} className="text-lg">
          + Adicionar país
        </BigButton>
        <BigButton variant="secondary" onClick={onExport}>
          📦 Exportar dados
        </BigButton>
        <BigButton variant="secondary" onClick={onImport}>
          📂 Importar dados
        </BigButton>
        <BigButton variant="danger" onClick={onReset}>
          🗑️ Zerar álbum
        </BigButton>
      </div>
    </>
  );
}

// ---------- Tela de um país ----------

function CountryView({
  country,
  stickers,
  filter,
  setFilter,
  search,
  setSearch,
  onCycle,
  onBack,
}: {
  country: Country;
  stickers: Record<string, StatusValue>;
  filter: "all" | "missing" | "have" | "duplicate";
  setFilter: (f: "all" | "missing" | "have" | "duplicate") => void;
  search: string;
  setSearch: (s: string) => void;
  onCycle: (n: number) => void;
  onBack: () => void;
}) {
  const stats = countryStats(country, stickers);
  const complete = stats.percent === 100 && stats.total > 0;

  const numbers: number[] = [];
  for (let n = country.start; n <= country.end; n++) numbers.push(n);

  const filtered = numbers.filter((n) => {
    const s = stickers[String(n)] ?? STATUS.MISSING;
    if (filter === "have" && s !== STATUS.HAVE) return false;
    if (filter === "missing" && s !== STATUS.MISSING) return false;
    if (filter === "duplicate" && s !== STATUS.DUPLICATE) return false;
    if (search.trim() && !String(n).includes(search.trim())) return false;
    return true;
  });

  const filterButtons: { key: typeof filter; label: string; color: string }[] = [
    { key: "all", label: "Todos", color: "bg-indigo-500 text-white" },
    { key: "missing", label: "Faltam", color: "bg-slate-400 text-white" },
    { key: "have", label: "✅ Tenho", color: "bg-emerald-500 text-white" },
    { key: "duplicate", label: "⭐ Repetidas", color: "bg-amber-500 text-white" },
  ];

  return (
    <>
      <button
        onClick={onBack}
        className="mb-4 text-indigo-600 font-bold flex items-center gap-1 active:scale-95"
      >
        ← Voltar
      </button>

      <header className="bg-white rounded-3xl shadow-lg p-5 mb-5 text-center">
        <div className="text-5xl mb-2">{country.flag}</div>
        <h1 className="text-3xl font-extrabold text-slate-800">
          {country.name} {complete && "🏆"}
        </h1>
        {complete && (
          <p className="mt-2 text-amber-600 font-bold animate-pulse">
            Parabéns! Você completou este país!
          </p>
        )}

        <div className="grid grid-cols-4 gap-2 mt-4">
          <StatPill label="Total" value={stats.total} color="bg-indigo-100 text-indigo-700" />
          <StatPill label="Tenho" value={stats.have} color="bg-emerald-100 text-emerald-700" />
          <StatPill label="Faltam" value={stats.missing} color="bg-slate-100 text-slate-600" />
          <StatPill label="Repet." value={stats.duplicate} color="bg-amber-100 text-amber-700" />
        </div>
        <div className="mt-3">
          <ProgressBar percent={stats.percent} />
          <p className="text-right text-sm font-bold text-emerald-600 mt-1">{stats.percent}%</p>
        </div>
      </header>

      {/* Busca */}
      <div className="bg-white rounded-2xl shadow-md p-3 mb-3 flex items-center gap-2">
        <span className="text-xl">🔍</span>
        <input
          type="number"
          inputMode="numeric"
          placeholder="Buscar número..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent outline-none text-lg font-semibold placeholder:text-slate-400"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="text-slate-400 font-bold w-8 h-8 rounded-full hover:bg-slate-100"
          >
            ×
          </button>
        )}
      </div>

      {/* Filtros */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 -mx-1 px-1">
        {filterButtons.map((b) => {
          const active = filter === b.key;
          return (
            <button
              key={b.key}
              onClick={() => setFilter(b.key)}
              className={`px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap shadow-sm active:scale-95 transition-all ${
                active ? b.color + " shadow-md" : "bg-white text-slate-600"
              }`}
            >
              {b.label}
            </button>
          );
        })}
      </div>

      {/* Legenda */}
      <div className="flex flex-wrap gap-3 justify-center mb-4 text-xs font-semibold text-slate-600">
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-full bg-slate-300" /> Faltando
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-full bg-emerald-500" /> Tenho ✅
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-full bg-amber-500" /> Repetida ⭐
        </span>
      </div>

      {/* Grade de figurinhas */}
      {filtered.length === 0 ? (
        <div className="text-center text-slate-500 py-10 bg-white rounded-3xl shadow-md">
          <div className="text-4xl mb-2">🤷</div>
          <p className="font-semibold">Nenhuma figurinha encontrada</p>
        </div>
      ) : (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
          {filtered.map((n) => {
            const s = stickers[String(n)] ?? STATUS.MISSING;
            const styles =
              s === STATUS.HAVE
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200"
                : s === STATUS.DUPLICATE
                ? "bg-amber-500 text-white shadow-lg shadow-amber-200"
                : "bg-white text-slate-500 border-2 border-slate-200";
            const icon =
              s === STATUS.HAVE ? "✅" : s === STATUS.DUPLICATE ? "⭐" : null;
            return (
              <button
                key={n}
                onClick={() => onCycle(n)}
                className={`aspect-square rounded-2xl font-extrabold text-2xl sm:text-3xl flex flex-col items-center justify-center active:scale-90 transition-all ${styles}`}
              >
                <span>{n}</span>
                {icon && <span className="text-sm mt-0.5">{icon}</span>}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}

// ---------- Modal de cadastro/edição ----------

const FLAG_OPTIONS = [
  "🌎", "🇧🇷", "🇦🇷", "🇫🇷", "🇮🇹", "🇩🇪", "🇪🇸", "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  "🇵🇹", "🇯🇵", "🇺🇸", "🇲🇽", "🇨🇦", "🇺🇾", "🇨🇱", "🇨🇴",
  "🇵🇪", "🇪🇨", "🇳🇱", "🇧🇪", "🇨🇭", "🇸🇪", "🇩🇰", "🇳🇴",
  "🇵🇱", "🇦🇹", "🇭🇷", "🇷🇸", "🇹🇷", "🇰🇷", "🇨🇳", "🇦🇺",
  "🇲🇦", "🇿🇦", "🇸🇳", "🇨🇲", "🇬🇭", "🇶🇦", "🇸🇦", "🇮🇷",
];

function CountryFormModal({
  open,
  country,
  onClose,
  onSave,
}: {
  open: boolean;
  country?: Country | null;
  onClose: () => void;
  onSave: (name: string, start: number, end: number, flag: string) => void;
}) {
  const [name, setName] = useState("");
  const [start, setStart] = useState("1");
  const [end, setEnd] = useState("20");
  const [flag, setFlag] = useState("🌎");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setName(country?.name ?? "");
      setStart(String(country?.start ?? 1));
      setEnd(String(country?.end ?? 20));
      setFlag(country?.flag ?? "🌎");
      setError(null);
    }
  }, [open, country]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const s = parseInt(start, 10);
    const en = parseInt(end, 10);
    if (!name.trim()) {
      setError("Coloque o nome do país.");
      return;
    }
    if (!Number.isFinite(s) || !Number.isFinite(en) || s < 1 || en < s) {
      setError("Os números devem ser válidos e o final ≥ inicial.");
      return;
    }
    if (en - s + 1 > 500) {
      setError("Máximo de 500 figurinhas por país.");
      return;
    }
    onSave(name.trim(), s, en, flag);
  }

  return (
    <Modal open={open} onClose={onClose} title={country ? "Editar país" : "Adicionar país"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Bandeira</label>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-4xl">{flag}</span>
            <span className="text-xs text-slate-500">Escolha um emoji abaixo</span>
          </div>
          <div className="grid grid-cols-8 gap-1 max-h-32 overflow-y-auto bg-slate-50 rounded-xl p-2">
            {FLAG_OPTIONS.map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => setFlag(f)}
                className={`text-2xl p-1 rounded-lg active:scale-90 transition ${
                  flag === f ? "bg-indigo-200" : "hover:bg-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Nome do país</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Brasil"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base font-semibold outline-none focus:border-indigo-400"
            autoFocus
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Nº inicial</label>
            <input
              type="number"
              inputMode="numeric"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              min={1}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base font-semibold outline-none focus:border-indigo-400"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Nº final</label>
            <input
              type="number"
              inputMode="numeric"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              min={1}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base font-semibold outline-none focus:border-indigo-400"
            />
          </div>
        </div>

        {error && (
          <p className="text-rose-600 text-sm font-semibold bg-rose-50 p-2 rounded-lg">{error}</p>
        )}

        <div className="flex gap-3 justify-end pt-2">
          <BigButton variant="secondary" onClick={onClose}>
            Cancelar
          </BigButton>
          <BigButton type="submit" variant="primary">
            {country ? "Salvar" : "Adicionar"}
          </BigButton>
        </div>
      </form>
    </Modal>
  );
}
