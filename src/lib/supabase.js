
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
const handlePasswordReset = async () => {
  if (!email.trim()) {
    setError("Please enter your email address first.");
    return;
  }

  const { error } = await supabase.auth.resetPasswordForEmail(
    email.trim(),
    {
      redirectTo: "http://localhost:5173/admin/reset-password",
    }
  );

  if (error) {
    setError(error.message);
  } else {
    setError("Password reset email sent. Check your inbox.");
  }
};