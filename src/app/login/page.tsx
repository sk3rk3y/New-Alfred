import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Alfred — Access",
};

export default async function LoginPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Already authenticated → go to chat
  if (user) {
    redirect("/chat");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <LoginForm />
    </main>
  );
}
