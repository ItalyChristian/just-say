"use client";

import { priorityLabels } from "@/entities/sla/sla-priority-map";
import { SlaPriority } from "@/entities/sla/sla-priority.types";

import { Select, withAllOption } from "@/shared/components/Select";
import { searchInput } from "@/shared/styles/components/input.css";
import { InputText } from "primereact/inputtext";
import * as styles from "./styles/tickets-table-filters.css";
import { TicketsTableFiltersProps } from "./types/filters.types";
import { slaOptions, statusFilter } from "./utils/status-options";
import { unassignedValue } from "./utils/table.constants";

export function TicketsTableFilters({
  search,
  responsibleId,
  status,
  slaFilter,
  priority,
  responsibleOptions,
  onSearchChange,
  onResponsibleChange,
  onStatusChange,
  onSlaFilterChange,
  onPriorityChange,
  showResponsibleFilter,
  showAllResponsibleOption,
  showPriorityFilter,
}: TicketsTableFiltersProps) {
  const optionValues = responsibleOptions.map((option) => ({
    label: option.name,
    value: option.id || unassignedValue,
  }));

  const responsible = withAllOption(optionValues, {
    label: "Todos os responsáveis",
  });

  const responsibleValue =
    responsibleId === ""
      ? unassignedValue
      : showAllResponsibleOption
        ? responsible.toSelectValue(responsibleId)
        : (responsibleId ?? unassignedValue);

  const priorityOptions = withAllOption(
    Object.values(SlaPriority).map((value) => ({
      label: priorityLabels[value],
      value,
    })),
    { label: "Todas as prioridades" },
  );

  return (
    <div className={styles.toolbar}>
      <InputText
        aria-label="Buscar chamados"
        className={searchInput}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Buscar chamados..."
        value={search}
      />

      {showResponsibleFilter && (
        <Select.Root
          ariaLabel="Filtrar por responsável"
          value={responsibleValue}
          onChange={(value) => {
            if (value === unassignedValue) {
              onResponsibleChange("");
            } else if (showAllResponsibleOption) {
              onResponsibleChange(responsible.fromSelectValue(value));
            } else {
              onResponsibleChange(value);
            }
          }}
          placeholder="Todos os responsáveis"
          showClear={showAllResponsibleOption && responsibleId !== null}
          onClear={() => onResponsibleChange(null)}
        >
          <Select.Content
            options={
              showAllResponsibleOption ? responsible.options : optionValues
            }
          />
        </Select.Root>
      )}

      {showPriorityFilter && (
        <Select.Root
          ariaLabel="Filtrar por prioridade"
          value={priorityOptions.toSelectValue(priority)}
          onChange={(value) =>
            onPriorityChange(priorityOptions.fromSelectValue(value))
          }
          placeholder="Todas as prioridades"
          showClear={priority !== null}
          onClear={() => onPriorityChange(null)}
        >
          <Select.Content options={priorityOptions.options} />
        </Select.Root>
      )}

      <Select.Root
        ariaLabel="Filtrar por status"
        value={statusFilter.toSelectValue(status)}
        onChange={(v) => onStatusChange(statusFilter.fromSelectValue(v))}
        placeholder="Todos os status"
        showClear={status !== null}
        onClear={() => onStatusChange(null)}
      >
        <Select.Content options={statusFilter.options} />
      </Select.Root>

      <Select.Root
        ariaLabel="Filtrar por SLA"
        value={slaOptions.toSelectValue(slaFilter)}
        onChange={(value) =>
          onSlaFilterChange(slaOptions.fromSelectValue(value))
        }
        placeholder="Todos os SLAs"
        showClear={slaFilter !== null}
        onClear={() => onSlaFilterChange(null)}
      >
        <Select.Content options={slaOptions.options} />
      </Select.Root>
    </div>
  );
}
