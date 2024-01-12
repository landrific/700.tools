import { list, check, todo, home, trash, sandTimerIcon } from "./Icons";

const menu = [
  {
    id: 1,
    title: "All tools",
    icon: home,
    link: "/tools",
  },
  
  {
    id: 3,
    title: "Accepted",
    icon: check,
    link: "/tools/accepted",
  },
  {
    id: 4,
    title: "Pending",
    icon: sandTimerIcon,
    link: "/tools/pending",
  },
  {
    id: 2,
    title: "Rejected",
    icon: trash,
    link: "/tools/rejected",
  },
];

export default menu;
