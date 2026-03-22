import Produto from "../models/Produto.js";
import { lerJSON, salvarJSON } from "../utils/fileHelper.js";

const caminho = "./src/data/produtos.json";

export const listarProdutos = async (req, res) => {
  const produtos = await lerJSON(caminho);
  res.json(produtos);
};

export const buscarProdutoPorId = async (req, res) => {
  const produtos = await lerJSON(caminho);
  const produto = produtos.find(p => p.id === Number(req.params.id));

  if (!produto) {
    return res.status(404).json({ mensagem: "Produto não encontrado." });
  }

  res.json(produto);
};

export const criarProduto = async (req, res) => {
  try {
    const produtos = await lerJSON(caminho);
    const { nome, preco, quantidade } = req.body;

    const novoProduto = new Produto(
      produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1,
      nome,
      Number(preco),
      Number(quantidade)
    );

    novoProduto.validar();

    produtos.push(novoProduto);
    await salvarJSON(caminho, produtos);

    res.status(201).json({
      mensagem: "Produto cadastrado com sucesso.",
      produto: novoProduto
    });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

export const atualizarProduto = async (req, res) => {
  try {
    const produtos = await lerJSON(caminho);
    const index = produtos.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
      return res.status(404).json({ mensagem: "Produto não encontrado." });
    }

    const { nome, preco, quantidade } = req.body;

    const produtoAtualizado = new Produto(
      Number(req.params.id),
      nome,
      Number(preco),
      Number(quantidade)
    );

    produtoAtualizado.validar();

    produtos[index] = produtoAtualizado;
    await salvarJSON(caminho, produtos);

    res.json({
      mensagem: "Produto atualizado com sucesso.",
      produto: produtoAtualizado
    });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

export const deletarProduto = async (req, res) => {
  const produtos = await lerJSON(caminho);
  const novosProdutos = produtos.filter(p => p.id !== Number(req.params.id));

  if (produtos.length === novosProdutos.length) {
    return res.status(404).json({ mensagem: "Produto não encontrado." });
  }

  await salvarJSON(caminho, novosProdutos);

  res.json({ mensagem: "Produto excluído com sucesso." });
};