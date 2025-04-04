import SidebarButton from "@/components/sidebar/sidebar-views/SidebarButton";
import { useViews } from "@/context/ViewContext";
import useResponsive from "@/hooks/useResponsive";
import { VIEWS } from "@/types/view";
import cn from "classnames";

function Sidebar() {
    const { activeView, isSidebarOpen, viewComponents, viewIcons } = useViews();
    const { minHeightReached } = useResponsive();

    return (
        <aside className="w-full">
            {/* Bottom nav bar */}
            <div
                className={cn(
                    "fixed bottom-0 left-0 z-50 flex h-[60px] w-full items-center justify-around border-t border-darkHover bg-dark p-2",
                    {
                        hidden: minHeightReached,
                    }
                )}
            >
                <SidebarButton viewName={VIEWS.FILES} icon={viewIcons[VIEWS.FILES]} />
                <SidebarButton viewName={VIEWS.CHATS} icon={viewIcons[VIEWS.CHATS]} />
                <SidebarButton viewName={VIEWS.RUN} icon={viewIcons[VIEWS.RUN]} />
                <SidebarButton viewName={VIEWS.CLIENTS} icon={viewIcons[VIEWS.CLIENTS]} />
                <SidebarButton viewName={VIEWS.SETTINGS} icon={viewIcons[VIEWS.SETTINGS]} />
            </div>

            {/* Sidebar Content (Active View) */}
            {isSidebarOpen && (
                <div className="absolute left-0 top-0 z-20 w-full flex-col bg-dark md:static md:min-w-[300px]">
                    {viewComponents[activeView]}
                </div>
            )}
        </aside>
    );
}

export default Sidebar;
