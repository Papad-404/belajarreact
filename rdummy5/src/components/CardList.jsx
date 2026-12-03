import Cardview from "./Cardview";

export default function CardGridList({ items = [], emptyText = "Belum ada data." }) {
  if (!items.length) {
    return (
      <p className="text-sm text-gray-500 dark:text-slate-400">
        {emptyText}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 items-start">
      {items.map((item, index) => (
        <Cardview
          key={item.id ?? index}
          title={item.title}
          subtitle={item.subtitle}
          popupContent={item.detail}
        />
      ))}
    </div>
  );
}