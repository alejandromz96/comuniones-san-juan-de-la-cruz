"use client";

import { ChevronDown, Pencil, Plus, Trash2 } from "lucide-react";
import { useMemo } from "react";
import type { CommunionChild, ParticipationItem } from "@/lib/communion-detail";

type ParticipationListProps = {
  children: CommunionChild[];
  isEditMode: boolean;
  items: ParticipationItem[];
  onCreateItem: () => void;
  onDeleteItem: (itemId: string) => void;
  onEditItem: (itemId: string) => void;
  selectedChildId: string | null;
};

function getChildName(relatedChildId: string | null, children: CommunionChild[]) {
  if (!relatedChildId) {
    return "";
  }

  return children.find((child) => child.id === relatedChildId)?.name ?? "";
}

export function ParticipationList({
  children,
  isEditMode,
  items,
  onCreateItem,
  onDeleteItem,
  onEditItem,
  selectedChildId,
}: ParticipationListProps) {
  const groupedItems = useMemo(() => {
    return items.reduce<Record<string, ParticipationItem[]>>((groups, item) => {
      const key = item.group.trim() || "Sin grupo";
      groups[key] = [...(groups[key] ?? []), item];
      return groups;
    }, {});
  }, [items]);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Participacion</h2>

        {isEditMode ? (
          <button
            type="button"
            onClick={onCreateItem}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
            aria-label="Anadir actividad"
          >
            <Plus aria-hidden="true" size={18} strokeWidth={2.25} />
          </button>
        ) : null}
      </div>

      {items.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {isEditMode ? "Todavia no hay actividades. Usa el boton + para anadir la primera." : "No hay actividades todavia."}
        </p>
      ) : (
        <div className="mt-4 flex flex-col gap-5">
          {Object.entries(groupedItems).map(([groupTitle, groupItems]) => (
            <div key={groupTitle}>
              <h3 className="mb-2 text-sm font-semibold uppercase text-slate-600">{groupTitle}</h3>

              <div className="divide-y divide-slate-100 rounded-lg border border-slate-100">
                {groupItems.map((item) => {
                  const childName = getChildName(item.relatedChildId, children);
                  const metaParts = [item.assignedPerson.trim(), childName].filter(Boolean);
                  const isSelected = selectedChildId !== null && item.relatedChildId === selectedChildId;

                  return (
                    <details
                      key={item.id}
                      className={`group ${isSelected ? "relative z-10 -m-px border border-slate-800 bg-slate-50" : ""}`}
                    >
                      <summary className="flex list-none items-center gap-3 px-3 py-3">
                        <div className="min-w-0 flex-1 cursor-pointer">
                          <p className={`font-semibold ${isSelected ? "text-slate-950" : "text-slate-900"}`}>
                            {item.title}
                          </p>
                          {metaParts.length > 0 ? (
                            <p className={`truncate text-sm ${isSelected ? "text-slate-700" : "text-slate-600"}`}>
                              {metaParts.join(" - ")}
                            </p>
                          ) : null}
                        </div>

                        {isEditMode ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={(event) => {
                                event.preventDefault();
                                onEditItem(item.id);
                              }}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                              aria-label={`Editar ${item.title}`}
                            >
                              <Pencil aria-hidden="true" size={15} strokeWidth={2.25} />
                            </button>

                            <button
                              type="button"
                              onClick={(event) => {
                                event.preventDefault();
                                onDeleteItem(item.id);
                              }}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 transition hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
                              aria-label={`Eliminar ${item.title}`}
                            >
                              <Trash2 aria-hidden="true" size={15} strokeWidth={2.25} />
                            </button>
                          </div>
                        ) : null}

                        <ChevronDown
                          aria-hidden="true"
                          size={18}
                          className="shrink-0 cursor-pointer text-slate-400 transition group-open:rotate-180"
                        />
                      </summary>

                      <div className="px-3 pb-4 text-sm leading-6 whitespace-pre-wrap text-slate-700">
                        {item.content}
                      </div>
                    </details>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
