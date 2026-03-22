export default class Pedido {
  constructor(id, cliente, itens = []) {
    this.id = id;
    this.cliente = cliente;
    this.itens = itens;
  }

  validar() {
    if (!this.cliente || this.cliente.trim() === "") {
      throw new Error("Nome do cliente é obrigatório.");
    }

    if (!Array.isArray(this.itens) || this.itens.length === 0) {
      throw new Error("O pedido deve conter ao menos um item.");
    }
  }

  calcularTotal() {
    return this.itens.reduce((total, item) => {
      return total + item.preco * item.quantidade;
    }, 0);
  }
}