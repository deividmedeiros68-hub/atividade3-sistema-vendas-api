import Pedido from "../models/Pedido.js";
import { lerJSON, salvarJSON } from "../utils/fileHelper.js";

const caminhoPedidos = "./src/data/pedidos.json";
const caminhoProdutos = "./src/data/produtos.json";

export const listarPedidos = async (req, res) => {
  const pedidos = await lerJSON(caminhoPedidos);
  res.json(pedidos);
};

export const buscarPedidoPorId = async (req, res) => {
  const pedidos = await lerJSON(caminhoPedidos);
  const pedido = pedidos.find(p => p.id === Number(req.params.id));

  if (!pedido) {
    return res.status(404).json({ mensagem: "Pedido não encontrado." });
  }

  res.json(pedido);
};

export const criarPedido = async (req, res) => {
  try {
    const pedidos = await lerJSON(caminhoPedidos);
    const produtos = await lerJSON(caminhoProdutos);
    const { cliente, itens } = req.body;

    const itensDetalhados = itens.map(item => {
      const produto = produtos.find(p => p.id === Number(item.id));
      if (!produto) {
        throw new Error(`Produto com ID ${item.id} não encontrado.`);
      }

      return {
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        quantidade: Number(item.quantidade)
      };
    });

    const novoPedido = new Pedido(
      pedidos.length > 0 ? pedidos[pedidos.length - 1].id + 1 : 1,
      cliente,
      itensDetalhados
    );

    novoPedido.validar();

    const pedidoFinal = {
      ...novoPedido,
      total: novoPedido.calcularTotal()
    };

    pedidos.push(pedidoFinal);
    await salvarJSON(caminhoPedidos, pedidos);

    res.status(201).json({
      mensagem: "Pedido cadastrado com sucesso.",
      pedido: pedidoFinal
    });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

export const atualizarPedido = async (req, res) => {
  try {
    const pedidos = await lerJSON(caminhoPedidos);
    const produtos = await lerJSON(caminhoProdutos);
    const index = pedidos.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
      return res.status(404).json({ mensagem: "Pedido não encontrado." });
    }

    const { cliente, itens } = req.body;

    const itensDetalhados = itens.map(item => {
      const produto = produtos.find(p => p.id === Number(item.id));
      if (!produto) {
        throw new Error(`Produto com ID ${item.id} não encontrado.`);
      }

      return {
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        quantidade: Number(item.quantidade)
      };
    });

    const pedidoAtualizado = new Pedido(
      Number(req.params.id),
      cliente,
      itensDetalhados
    );

    pedidoAtualizado.validar();

    pedidos[index] = {
      ...pedidoAtualizado,
      total: pedidoAtualizado.calcularTotal()
    };

    await salvarJSON(caminhoPedidos, pedidos);

    res.json({
      mensagem: "Pedido atualizado com sucesso.",
      pedido: pedidos[index]
    });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

export const deletarPedido = async (req, res) => {
  const pedidos = await lerJSON(caminhoPedidos);
  const novosPedidos = pedidos.filter(p => p.id !== Number(req.params.id));

  if (pedidos.length === novosPedidos.length) {
    return res.status(404).json({ mensagem: "Pedido não encontrado." });
  }

  await salvarJSON(caminhoPedidos, novosPedidos);

  res.json({ mensagem: "Pedido excluído com sucesso." });
};