import type { CoreModule } from "../types";

const lorem =
  "A semper lectus dignissim risus nulla posuere. Sem lorem tempor mauris senectus sed interdum sapien consectetur a.";

const bullets = [
  "Asemper lectus",
  "Sem gravida",
  "Risus nulla posuere",
  "Malesuada eu nisl",
  "Consectetur a sapien",
  "Tempor mauris senectus",
];

/** MegaHcm Core sidebar modules */
export const coreModules: CoreModule[] = [
  { id: "hr", label: "Human Resources", description: lorem, bullets },
  {
    id: "talent",
    label: "Talent Management",
    description: lorem,
    bullets,
  },
  {
    id: "workforce",
    label: "Workforce Management",
    description: lorem,
    bullets,
  },
  { id: "payroll", label: "Payroll", description: lorem, bullets },
  {
    id: "attendance",
    label: "Attendance Management",
    description: lorem,
    bullets,
  },
  {
    id: "employee",
    label: "Employee Management",
    description: lorem,
    bullets,
  },
  {
    id: "inventory",
    label: "Inventory Management",
    description: lorem,
    bullets,
  },
  {
    id: "vehicle",
    label: "Vehicle Inspection",
    description: lorem,
    bullets,
  },
];

export const coreSectionContent = {
  title: "MegaHcm Core",
  subheading: "MegaHcm Core",
  description: lorem,
};
