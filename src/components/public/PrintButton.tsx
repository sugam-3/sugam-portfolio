"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";

// A Client Component, because window.print() only exists in the browser.
export function PrintButton() {
  return (
    <Button variant="secondary" onClick={() => window.print()}>
      <Printer className="size-4" aria-hidden="true" />
      Print
    </Button>
  );
}