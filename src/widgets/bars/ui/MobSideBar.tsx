import { pageList } from "./SideBar";
import { LinkBtn } from "@/src/features/link-btn";

const MobSideBar = () => {
  return (
    <aside className="fixed bottom-0 left-0 w-full md:hidden">
      <div className="flex justify-between py-2 px-4 border-t-[2px]">
        {pageList.map((e) => {
          return (
            <LinkBtn
              key={e.name}
              activeStyle="bg-gray-400 dark:bg-gray-300"
              icon={e.icon}
              link={e.url}
              style="bg-gray-200 p-[5px_10px] rounded-xl dark:bg-[#fff] dark:text-black"
              text={""}
            />
          );
        })}
      </div>
    </aside>
  );
};

export default MobSideBar;
