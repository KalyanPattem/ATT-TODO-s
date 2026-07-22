import { Table, StringColumn, ReferenceColumn, DateColumn, ChoiceColumn } from "@servicenow/sdk/core";

export const x_snc_att_to_dos_todo = Table({
  name: "x_snc_att_to_dos_todo",
  label: "To Do",
  accessible_from: "public",
  allow_web_service_access: true,
  display: "title",
  auto_number: {
    prefix: "TODO",
    number: 1000,
    number_of_digits: 7
  },
  schema: {
    title: StringColumn({
      label: "Title",
      maxLength: 100,
      mandatory: true
    }),
    description: StringColumn({
      label: "Description",
      maxLength: 4000
    }),
    assigned_to: ReferenceColumn({
      label: "Assigned To",
      referenceTable: "sys_user"
    }),
    due_date: DateColumn({
      label: "Due Date"
    }),
    priority: ChoiceColumn({
      label: "Priority",
      default: "medium",
      dropdown: "dropdown_without_none",
      choices: {
        critical: { label: "Critical", sequence: 0 },
        high: { label: "High", sequence: 1 },
        medium: { label: "Medium", sequence: 2 },
        low: { label: "Low", sequence: 3 }
      }
    }),
    status: ChoiceColumn({
      label: "Status",
      default: "open",
      dropdown: "dropdown_without_none",
      choices: {
        open: { label: "Open", sequence: 0 },
        in_progress: { label: "In Progress", sequence: 1 },
        completed: { label: "Completed", sequence: 2 },
        cancelled: { label: "Cancelled", sequence: 3 }
      }
    })
  }
});
