import { list, check, todo, home, trash, sandTimerIcon } from "./Icons";

const menu = [
  {
    id: 1,
    title: "All Tools",
    icon: home,
    link: "/",
  },
  
  {
    id: 3,
    title: "Accepted",
    icon: check,
    link: "/accepted",
  },
  {
    id: 4,
    title: "Pending",
    icon: sandTimerIcon,
    link: "/pending",
  },
  {
    id: 2,
    title: "Rejected",
    icon: trash,
    link: "/rejected",
  },
];

export default menu;
