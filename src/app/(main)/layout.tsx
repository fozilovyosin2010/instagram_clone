import { AuthGuardRoot } from "@/src/features/guard";

import { SideBar } from "@/src/widgets/bars";
import MobSideBar from "@/src/widgets/bars/ui/MobSideBar";

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <AuthGuardRoot>
      <div>
        <SideBar />
        <main className="min-h-full md:ml-[400px]">{children}</main>
        <MobSideBar />
      </div>
    </AuthGuardRoot>
  );
};

export default layout;
