import ErrorComponent from "@/components/ui/Error";
import { useRouter } from "expo-router";
import React from "react";

interface GlobalErrorProps {
  retry: () => void;
}

export default function HomeError({ retry }: GlobalErrorProps) {
  const router = useRouter();

  return (
    <ErrorComponent
      goHome={() => router.push("/(home)")}
      retry={retry}
      title="Error en login!"
      message="Hubo un error al intentar loguear al usuario"
    />
  );
}