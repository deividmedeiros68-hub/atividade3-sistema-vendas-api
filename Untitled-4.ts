import express from "express";
import produtoRoutes from "./routes/produtoRoutes.js";
import pedidoRoutes from "./routes/pedidoRoutes.js";

const app = express();

app.use(express.json());
app.use(express.static("../frontend"));

app.use("/api/produtos", produtoRoutes);
app.use("/api/pedidos", pedidoRoutes);

export default app;