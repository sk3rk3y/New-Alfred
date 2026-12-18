import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Alfred",
};

export default async function ChatPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
      <div className="text-center space-y-4">
        <p className="text-[#888888] text-sm tracking-widest uppercase">
          Good evening
        </p>
        <h1 className="text-4xl font-light text-[#e8e8e8] tracking-wide">
          Alfred
        </h1>
        <p className="text-[#888888] text-sm">
          How may I assist you today?
        </p>
        {/* Chat interface will be built in Phase 2 */}
        <div className="mt-8 p-4 border border-[#1f1f1f] rounded-lg text-[#555] text-xs">
          Intelligence Engine — coming in Phase 2
        </div>
      </div>
    </div>
  );
}
