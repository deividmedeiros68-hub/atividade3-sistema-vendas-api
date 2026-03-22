import fs from "fs/promises";

export async function lerJSON(caminho) {
  try {
    const dados = await fs.readFile(caminho, "utf-8");
    return JSON.parse(dados);
  } catch (erro) {
    if (erro.code === "ENOENT") return [];
    throw erro;
  }
}

export async function salvarJSON(caminho, dados) {
  await fs.writeFile(caminho, JSON.stringify(dados, null, 2), "utf-8");
}