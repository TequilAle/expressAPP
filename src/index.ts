import express, { Request, Response, NextFunction } from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Modelo de usuario
interface Usuario {
  id: number;
  email: string;
  contraseña: string;
  nombre: string;
  fechaNacimiento: string;
}

// Base de datos temporal
let usuarios: Usuario[] = [];
let id = 1;

// Middleware de autorización
function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;

  if (auth !== "fha5HpDXSXSjKU0QCbdXiz1a") {
    return res.status(401).json({ mensaje: "No autorizado" });
  }

  next();
}

// Middleware de token
function tokenMiddleware(req: Request, res: Response, next: NextFunction) {
  if (req.method !== "GET") {
    const token = req.headers.token;

    if (token !== "HIZe4D32twWOUP9h0I1IVTlr") {
      return res.status(403).json({ mensaje: "Token inválido" });
    }
  }

  next();
}

app.use(authMiddleware);
app.use(tokenMiddleware);

// Crear usuario
app.post("/usuarios", (req: Request, res: Response) => {
  const { email, contraseña, nombre, fechaNacimiento } = req.body;

  const usuario: Usuario = {
    id: id++,
    email,
    contraseña,
    nombre,
    fechaNacimiento,
  };

  usuarios.push(usuario);

  res.json(usuario);
});

// Obtener usuarios
app.get("/usuarios", (req: Request, res: Response) => {
  res.json(usuarios);
});

// Actualizar usuario
app.put("/usuarios/:id", (req: Request, res: Response) => {
  const userId = parseInt(req.params.id as string);

  const usuario = usuarios.find((u) => u.id === userId);

  if (!usuario) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  const { email, contraseña, nombre, fechaNacimiento } = req.body;

  usuario.email = email;
  usuario.contraseña = contraseña;
  usuario.nombre = nombre;
  usuario.fechaNacimiento = fechaNacimiento;

  res.json(usuario);
});

// Eliminar usuario
app.delete("/usuarios/:id", (req: Request, res: Response) => {
  const userId = parseInt(req.params.id as string);

  usuarios = usuarios.filter((u) => u.id !== userId);

  res.json({ mensaje: "Usuario eliminado" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
