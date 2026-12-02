import React from "react";
import { AuthShell } from "@/components/AuthShell";
import { TwoFactorClient } from "@/components/TwoFactorClient";

export default function VerificationPage() {
  return (
    <AuthShell>
      <TwoFactorClient />
    </AuthShell>
  );
}
