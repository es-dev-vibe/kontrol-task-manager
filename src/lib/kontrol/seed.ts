import { addDays, formatDate, instantOnDate, todayISO } from "./dates.ts";
import type { Employee, HistoryEntry, Persisted, Priority, Status, Task } from "./types.ts";

const PEOPLE: Array<[string, string]> = [
  ["Игорь Лебедев", "Руководитель проектов"],
  ["Марина Орлова", "Финансовый аналитик"],
  ["Павел Кузнецов", "Юрист"],
  ["Елена Волкова", "Специалист по документообороту"],
  ["Дмитрий Савельев", "Инженер"],
  ["Ольга Никитина", "Менеджер по работе с клиентами"],
  ["Сергей Морозов", "Системный администратор"],
  ["Наталья Белова", "Бухгалтер"],
  ["Алексей Григорьев", "Специалист по закупкам"],
];

type SeedTask = {
  title: string;
  description: string;
  assignee: number;
  due: number;
  created: number;
  status: Status;
  priority: Priority;
  comment: string;
  completed?: number;
};

const TASKS: SeedTask[] = [
  {
    title: "Подготовить ежемесячный отчёт",
    description: "Свести показатели отделов и подготовить пояснения для планёрки руководства.",
    assignee: 2,
    due: -4,
    created: -12,
    status: "progress",
    priority: "high",
    comment: "Свести данные по отделам до конца дня.",
  },
  {
    title: "Проверить комплект документов",
    description: "Сверить комплект к договору поставки: спецификация, счета и доверенности.",
    assignee: 4,
    due: -2,
    created: -9,
    status: "review",
    priority: "high",
    comment: "Жду подпись юриста.",
  },
  {
    title: "Согласовать график работ",
    description: "Согласовать график выездных работ на объект с подрядчиком и инженером.",
    assignee: 1,
    due: -1,
    created: -7,
    status: "progress",
    priority: "medium",
    comment: "",
  },
  {
    title: "Обновить базу данных",
    description: "Обновить справочник контрагентов и убрать дубли карточек.",
    assignee: 7,
    due: -6,
    created: -11,
    status: "new",
    priority: "high",
    comment: "Нужен доступ к серверу.",
  },
  {
    title: "Проверить выполнение поручений",
    description: "Проверить статус поручений с прошлой планёрки и отметить закрытые.",
    assignee: 1,
    due: 0,
    created: -3,
    status: "progress",
    priority: "high",
    comment: "Сводка к планёрке.",
  },
  {
    title: "Подготовить презентацию",
    description: "Собрать презентацию по итогам квартала для встречи с заказчиком.",
    assignee: 6,
    due: 0,
    created: -2,
    status: "new",
    priority: "medium",
    comment: "",
  },
  {
    title: "Согласовать договор с подрядчиком",
    description: "Проверить редакцию договора и направить замечания подрядчику.",
    assignee: 3,
    due: 1,
    created: -6,
    status: "progress",
    priority: "high",
    comment: "Версия 3 на согласовании.",
  },
  {
    title: "Сверить акты выполненных работ",
    description: "Сопоставить акты с заявками и отметить расхождения для бухгалтерии.",
    assignee: 8,
    due: 2,
    created: -5,
    status: "review",
    priority: "medium",
    comment: "",
  },
  {
    title: "Запросить коммерческие предложения",
    description: "Запросить предложения у трёх поставщиков расходных материалов.",
    assignee: 9,
    due: 3,
    created: -1,
    status: "new",
    priority: "low",
    comment: "Три поставщика.",
  },
  {
    title: "Обновить регламент делопроизводства",
    description: "Актуализировать порядок регистрации входящих и исходящих писем.",
    assignee: 4,
    due: 9,
    created: -8,
    status: "progress",
    priority: "medium",
    comment: "Черновик в папке регламентов.",
  },
  {
    title: "Провести инвентаризацию склада",
    description: "Снять остатки по складу инструмента и сверить их с учётной ведомостью.",
    assignee: 5,
    due: 14,
    created: -4,
    status: "new",
    priority: "low",
    comment: "",
  },
  {
    title: "Подготовить ответ на претензию",
    description: "Подготовить проект ответа на претензию заказчика по срокам поставки.",
    assignee: 3,
    due: 6,
    created: -10,
    status: "progress",
    priority: "high",
    comment: "Срок ответа ограничен договором.",
  },
  {
    title: "Закрыть авансовый отчёт",
    description: "Проверить чеки командировки и закрыть авансовый отчёт.",
    assignee: 8,
    due: -5,
    created: -16,
    status: "done",
    priority: "medium",
    comment: "Сдан в бухгалтерию.",
    completed: -4,
  },
  {
    title: "Настроить резервное копирование",
    description: "Проверить расписание резервного копирования файлового сервера.",
    assignee: 7,
    due: -2,
    created: -13,
    status: "done",
    priority: "high",
    comment: "",
    completed: -1,
  },
  {
    title: "Обновить контакты клиентов",
    description: "Обновить телефоны и адреса в карточках действующих клиентов.",
    assignee: 6,
    due: 1,
    created: -5,
    status: "done",
    priority: "low",
    comment: "Карточки в CRM обновлены.",
    completed: 0,
  },
  {
    title: "Согласовать бюджет командировок",
    description: "Согласовать лимиты командировок на следующий месяц с руководителями отделов.",
    assignee: 2,
    due: 7,
    created: -3,
    status: "review",
    priority: "medium",
    comment: "",
  },
  {
    title: "Проверить сроки гарантии оборудования",
    description: "Сверить гарантийные сроки станков и отметить позиции к продлению.",
    assignee: 5,
    due: -9,
    created: -18,
    status: "progress",
    priority: "medium",
    comment: "Два станка вне гарантии.",
  },
  {
    title: "Подготовить справку для руководства",
    description: "Подготовить краткую справку по открытым поручениям с рисками по срокам.",
    assignee: 1,
    due: 1,
    created: -1,
    status: "new",
    priority: "medium",
    comment: "",
  },
  {
    title: "Оформить заявку на канцтовары",
    description: "Собрать заявки отделов и оформить единый заказ канцтоваров.",
    assignee: 9,
    due: 4,
    created: -8,
    status: "done",
    priority: "low",
    comment: "",
    completed: -3,
  },
  {
    title: "Собрать пакет для налоговой",
    description: "Собрать первичные документы для сдачи отчётности за период.",
    assignee: 8,
    due: 2,
    created: -6,
    status: "progress",
    priority: "high",
    comment: "Не хватает двух счетов.",
  },
  {
    title: "Проверить доступы новых сотрудников",
    description: "Проверить, что новым сотрудникам выданы доступы к почте и диску.",
    assignee: 7,
    due: 8,
    created: 0,
    status: "new",
    priority: "medium",
    comment: "",
  },
  {
    title: "Согласовать макет коммерческого предложения",
    description: "Согласовать макет предложения для нового заказчика с руководителем.",
    assignee: 6,
    due: 3,
    created: -2,
    status: "review",
    priority: "medium",
    comment: "Макет у дизайнера.",
  },
  {
    title: "Подписать дополнительные соглашения",
    description: "Подготовить дополнительные соглашения к действующим договорам аренды.",
    assignee: 3,
    due: 11,
    created: -2,
    status: "new",
    priority: "low",
    comment: "",
  },
  {
    title: "Разобрать входящую корреспонденцию",
    description: "Зарегистрировать входящие письма и передать их исполнителям.",
    assignee: 4,
    due: 0,
    created: -1,
    status: "review",
    priority: "low",
    comment: "Письма за вчера.",
  },
];

function quote(value: string): string {
  return `«${value}»`;
}

export function buildDemo(now = new Date()): Persisted {
  const today = todayISO(now);
  const employees: Employee[] = PEOPLE.map(([name, position], index) => ({
    id: `emp-${index + 1}`,
    name,
    position,
  }));

  const tasks: Task[] = TASKS.map((item, index) => {
    const employee = employees[item.assignee - 1];
    const createdDate = addDays(today, item.created);
    const completedAt =
      item.status === "done" && item.completed !== undefined
        ? instantOnDate(addDays(today, item.completed), 16, 10)
        : null;
    return {
      id: `task-${1001 + index}`,
      number: 1001 + index,
      title: item.title,
      description: item.description,
      assigneeId: employee?.id ?? "",
      assigneeFallback: employee?.name ?? "",
      createdAt: instantOnDate(createdDate, 9 + (index % 7), (index * 7) % 60),
      dueDate: addDays(today, item.due),
      priority: item.priority,
      status: item.status,
      comment: item.comment,
      completedAt,
    };
  });

  const history: HistoryEntry[] = [];
  let seq = 0;
  const push = (entry: Omit<HistoryEntry, "id">, order: number) => {
    seq += 1;
    history.push({ ...entry, id: `seed-${seq}` });
    return order;
  };

  employees.forEach((employee, index) => {
    push(
      {
        at: instantOnDate(addDays(today, -21), 9, index * 5),
        action: "employee_create",
        entityType: "employee",
        entityId: employee.id,
        entityName: employee.name,
        field: null,
        oldValue: null,
        newValue: null,
        summary: `${employee.name} — сотрудник добавлен`,
      },
      index,
    );
  });

  const natalia = employees[7];
  if (natalia) {
    push(
      {
        at: instantOnDate(addDays(today, -2), 11, 20),
        action: "employee_edit",
        entityType: "employee",
        entityId: natalia.id,
        entityName: natalia.name,
        field: "Должность",
        oldValue: "Помощник бухгалтера",
        newValue: natalia.position,
        summary: `${natalia.name} — изменено поле «Должность»: «Помощник бухгалтера» → «${natalia.position}»`,
      },
      100,
    );
  }

  tasks.forEach((task, index) => {
    push(
      {
        at: task.createdAt,
        action: "task_create",
        entityType: "task",
        entityId: task.id,
        entityName: task.title,
        field: null,
        oldValue: null,
        newValue: null,
        summary: `${quote(task.title)} — задача создана`,
      },
      200 + index,
    );
  });

  const report = tasks[0];
  if (report) {
    const previous = addDays(today, -7);
    push(
      {
        at: instantOnDate(addDays(today, -8), 14, 5),
        action: "task_due",
        entityType: "task",
        entityId: report.id,
        entityName: report.title,
        field: "Срок исполнения",
        oldValue: formatDate(previous, "dmy"),
        newValue: formatDate(report.dueDate, "dmy"),
        summary: `${quote(report.title)} — срок изменён с ${quote(formatDate(previous, "dmy"))} на ${quote(formatDate(report.dueDate, "dmy"))}`,
      },
      300,
    );
  }

  const regulation = tasks[9];
  if (regulation) {
    push(
      {
        at: instantOnDate(addDays(today, -3), 12, 40),
        action: "task_edit",
        entityType: "task",
        entityId: regulation.id,
        entityName: regulation.title,
        field: "Комментарий",
        oldValue: "—",
        newValue: regulation.comment || "—",
        summary: `${quote(regulation.title)} — изменено поле «Комментарий»: «—» → «${regulation.comment || "—"}»`,
      },
      301,
    );
  }

  tasks.forEach((task, index) => {
    if (task.status !== "done" || !task.completedAt) return;
    push(
      {
        at: task.completedAt,
        action: "task_status",
        entityType: "task",
        entityId: task.id,
        entityName: task.title,
        field: "Статус",
        oldValue: "В работе",
        newValue: "Выполнена",
        summary: `${quote(task.title)} — статус изменён с «В работе» на «Выполнена»`,
      },
      400 + index,
    );
  });

  const indexed = history.map((entry, index) => ({ entry, index }));
  indexed.sort((a, b) => b.entry.at.localeCompare(a.entry.at) || b.index - a.index);

  return {
    version: 1,
    initialized: true,
    employees,
    tasks,
    history: indexed.map((item) => item.entry),
    settings: {
      organizationName: "ООО «НордСервис»",
      currentUserName: "Анна Соколова",
      dateFormat: "dmy",
    },
    nextTaskNumber: 1001 + tasks.length,
    nextEmployeeNumber: employees.length + 1,
  };
}
