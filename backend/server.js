import express from "express";

const app = express();

// middleware para leer JSON y formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// endpoint de login
app.post("/api/login", (req, res) => {
  const { usuario, contraseña } = req.body;

  if (usuario === "admin" && contraseña === "admin") {
    res.json({ mensaje: "✅ Autenticación satisfactoria" });
  } else {
    res.status(401).json({ error: "❌ Usuario o contraseña incorrectos" });
  }
});

// endpoint del blog (solo información de ejemplo)
app.get("/api/blog", (req, res) => {
  res.json({
    titulo: "۶Diario personalৎ",
    contenido:
      "Este es tu diario de información privado.",
  });
});

// levantar el servidor
app.listen(3000, () => {
  console.log("🚀 API de Login/Blog corriendo en http://localhost:3000");
});
