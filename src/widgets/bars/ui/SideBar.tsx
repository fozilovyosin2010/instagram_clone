import {
  ArrowLeftRight,
  Bell,
  CircleUserRound,
  Compass,
  House,
  LogOut,
  MessageCircle,
  Settings,
  SquarePlay,
} from "lucide-react";

import Image from "next/image";

import Logo from "@/public/instagram.svg";

import { ActionBtn, type IactionList } from "@/src/features/action-btn";
import { LinkBtn } from "@/src/features/link-btn";
export const pageList = [
  {
    id: 1,
    icon: <House />,
    name: "Home",
    url: "/",
  },
  {
    id: 2,
    icon: <Compass />,
    name: "Interestings",
    url: "/interestings",
  },
  {
    id: 3,
    icon: <SquarePlay />,
    name: "Reels",
    url: "/reels",
  },
  {
    id: 4,
    icon: <MessageCircle />,
    name: "Messages",
    url: "/messages",
  },

  {
    id: 5,
    icon: <Bell />,
    name: "Notifications",
    url: "/notifications",
  },
  {
    id: 6,
    icon: <CircleUserRound />,
    name: "Profile",
    url: "/profile",
  },
];

const actionList: IactionList[] = [
  {
    id: 23,
    text: "Setting",
    icon: <Settings />,
    isDestructive: false,
  },
  {
    id: 34,
    text: "Switch account",
    icon: <ArrowLeftRight />,
    isDestructive: false,
  },
  {
    id: 56,
    text: "Log out",
    icon: <LogOut />,
    isDestructive: true,
  },
];

export const SideBar = () => {
  return (
    <aside className="fixed left-0 top-0 bottom-0 border-r h-full w-[270px] flex flex-col justify-between max-md:hidden">
      <div>
        <div className="flex items-center ml-4">
          <Image
            src={Logo}
            className="w-[50px] h-[50px]"
            alt="instagram-logo"
          />
          <h1 className="text-[20px] font-mono pacifico font-[400] text-[#]">
            Instagram
          </h1>
        </div>
        <hr />
        <nav className="flex flex-col ml-4 gap-1">
          {pageList.map((e, i) => {
            return (
              <LinkBtn
                key={`${e.name}-${i}`}
                icon={e.icon}
                text={e.name}
                activeStyle="bg-blue-300 dark:bg-blue-400 border-r-[4px] border-r-blue-700 dark:border-r-blue-900 text-blue-900 duration-400"
                style="flex gap-3 items-center p-[10px_20px] inter font-[500] rounded-l-2xl hover:bg-blue-300 hover:border-r-[4px] hover:border-r-blue-700 hover:duration-400 hover:text-blue-900 dark:hover:bg-blue-400 dark:hover:border-r-blue-900"
                link={e.url}
              />
            );
          })}
        </nav>
      </div>
      <div className="flex gap-3 items-center p-[10px_20px] duration-400 border-t pt-3">
        <ActionBtn list={actionList} />
      </div>
    </aside>
  );
};
