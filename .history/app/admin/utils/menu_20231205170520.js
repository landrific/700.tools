import { list, check, todo, home, trash, sandTimerIcon } from "./Icons";

const menu = [
  {
    id: 1,
    title: "All Tools",
    icon: home,
    link: "/admin",
  },
  
  {
    id: 3,
    title: "Accepted",
    icon: check,
    link: "/admin/accepted",
  },
  {
    id: 4,
    title: "Pending",
    icon: sandTimerIcon,
    link: "/admin/pending",
  },
  {
    id: 2,
    title: "Rejected",
    icon: trash,
    link: "/admin/rejected",
  },
];

export default menu;
