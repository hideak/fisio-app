"use client";

import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function MenuAccountCard() {
  function handleLogout() {
    // Ação de logout será conectada quando a autenticação estiver implementada.
  }

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">Conta</CardTitle>
      </CardHeader>
      <CardContent>
        <Button
          type="button"
          variant="destructive"
          className="w-full"
          onClick={handleLogout}
        >
          <LogOut aria-hidden="true" />
          Sair da conta
        </Button>
      </CardContent>
    </Card>
  );
}
