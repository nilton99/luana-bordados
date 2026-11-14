export function categoriaDaFoto(nome: string, confirmada?: "encantadas") {
  return nome.toLocaleLowerCase().includes("encantadas") || confirmada === "encantadas"
    ? "encantadas" as const
    : undefined;
}