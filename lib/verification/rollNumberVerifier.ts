// TODO: When college provides official DB/API access, replace the body of this function with a real lookup (e.g. Supabase verified_roll_numbers table, or an external college API call). The function signature and return type must stay the same so nothing else in the app needs to change.

export interface RollVerificationResult {
  valid: boolean;
  reason?: string;
  entryType?: "regular" | "lateral";
}

export async function verifyRollNumber(rollNumber: string): Promise<RollVerificationResult> {
  if (!rollNumber) {
    return { valid: false, reason: "Roll number is required." };
  }

  const formatted = rollNumber.trim().toUpperCase();

  // Pattern check: e.g. 21B01A0501 or 21B05A0501
  const rollPattern = /^\d{2}B0[15]A\d{2}[A-Z0-9]\d$/;
  if (!rollPattern.test(formatted)) {
    return {
      valid: false,
      reason: "Invalid SVECW roll number format (e.g., 21B01A0501 or 21B05A0501).",
    };
  }

  // Extract year prefix (first 2 digits)
  const yearPrefixStr = formatted.slice(0, 2);
  const entryYearShort = parseInt(yearPrefixStr, 10);

  if (isNaN(entryYearShort)) {
    return { valid: false, reason: "Invalid year prefix in roll number." };
  }

  // Get current 2-digit year (e.g. 2026 -> 26)
  const currentFullYear = new Date().getFullYear();
  const currentYearShort = currentFullYear % 100;

  // Valid range: last 6 years up to current year
  // Handles century wrapping gracefully if needed
  const minYearShort = currentYearShort >= 6 ? currentYearShort - 6 : 100 + (currentYearShort - 6);

  let isWithinRange = false;
  if (currentYearShort >= 6) {
    isWithinRange = entryYearShort >= minYearShort && entryYearShort <= currentYearShort;
  } else {
    // Edge case if currentYearShort < 6 (e.g. year 2003)
    isWithinRange = entryYearShort >= minYearShort || entryYearShort <= currentYearShort;
  }

  if (!isWithinRange) {
    return {
      valid: false,
      reason: `Roll number year (${yearPrefixStr}) is outside the valid active student range (past 6 years).`,
    };
  }

  // Determine entryType: position 5 (index 4) -> '1' = regular, '5' = lateral
  const entryChar = formatted.charAt(4);
  const entryType: "regular" | "lateral" = entryChar === "5" ? "lateral" : "regular";

  return {
    valid: true,
    entryType,
  };
}
