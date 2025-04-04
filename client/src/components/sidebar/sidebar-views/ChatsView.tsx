import ChatInput from "@/components/chats/ChatInput"
import ChatList from "@/components/chats/ChatList"
import useResponsive from "@/hooks/useResponsive"

const ChatsView = () => {
    const { viewHeight } = useResponsive()

    return (
        <div
            className="flex max-h-full min-h-[400px] w-full flex-col gap-2 p-4 pb-16"
            style={{ height: viewHeight }}
        >
            <h1 className="view-title">Group Chat</h1>
            {/* Chat list should scroll, not the entire view */}
            <div className="flex-grow overflow-y-auto">
                <ChatList />
            </div>
            {/* Chat input stays at the bottom */}
            <ChatInput />
        </div>
    )
}

export default ChatsView
