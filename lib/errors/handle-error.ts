/**
 * Global User-Friendly Error Sanitizer & Handler
 * Converts technical Supabase, Postgres, Zod, and API errors into human-readable, empathetic user messages.
 */

export function mapToUserFriendlyError(err: any): string {
  if (!err) {
    return "An unexpected error occurred. Please try again.";
  }

  // 1. If error is a string message
  const rawMsg = typeof err === "string" ? err : err.message || err.details || err.hint || JSON.stringify(err);
  const lowerMsg = rawMsg.toLowerCase();

  // 2. Auth & Signup Mappings
  if (lowerMsg.includes("user_already_exists") || lowerMsg.includes("already registered") || lowerMsg.includes("email address has already been registered")) {
    return "This email address is already registered. Please log in instead.";
  }

  if (lowerMsg.includes("profiles_roll_number_key") || lowerMsg.includes("roll number already exists") || lowerMsg.includes("duplicate key value violates unique constraint \"profiles_roll_number")) {
    return "This roll number is already registered to another student account.";
  }

  if (lowerMsg.includes("invalid login credentials") || lowerMsg.includes("invalid_credentials") || lowerMsg.includes("wrong password") || lowerMsg.includes("user not found")) {
    return "Invalid email or password. Please check your login credentials.";
  }

  if (lowerMsg.includes("password should be at least")) {
    return "Password must be at least 6 characters long.";
  }

  if (lowerMsg.includes("email not confirmed")) {
    return "Please verify your email address to sign in.";
  }

  // 3. Database & RLS Mappings (Sanitize internal database messages)
  if (lowerMsg.includes("row-level security") || lowerMsg.includes("violates row-level security policy") || lowerMsg.includes("permission denied") || lowerMsg.includes("42501")) {
    return "Unable to save your request due to access permission. Please refresh and try again.";
  }

  if (lowerMsg.includes("foreign key constraint") || lowerMsg.includes("violates foreign key")) {
    return "Selected reference item was not found. Please re-select and try again.";
  }

  if (lowerMsg.includes("duplicate key") || lowerMsg.includes("unique constraint")) {
    return "An item with this detail already exists.";
  }

  if (lowerMsg.includes("network error") || lowerMsg.includes("failed to fetch")) {
    return "Network error. Please check your internet connection and try again.";
  }

  // Fallback for user safety
  if (rawMsg.length > 0 && !rawMsg.includes("{") && !rawMsg.includes("violates") && !rawMsg.includes("postgres")) {
    return rawMsg;
  }

  return "Something went wrong. Please try again or contact campus support.";
}
