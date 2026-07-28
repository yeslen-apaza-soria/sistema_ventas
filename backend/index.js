import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensaje: "Servidor funcionando correctamente"
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});