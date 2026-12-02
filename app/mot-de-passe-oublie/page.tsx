import React from "react";
import { AuthShell } from "@/components/AuthShell";
import { ForgotPasswordClient } from "@/components/ForgotPasswordClient";

export default function MotDePasseOubliePage() {
  return (
    <AuthShell>
      <ForgotPasswordClient />
    </AuthShell>
  );
}
