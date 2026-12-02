import React from "react";
import { EspaceClientShell } from "@/components/ec/EspaceClientShell";

export default function EspaceClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <EspaceClientShell>{children}</EspaceClientShell>;
}
