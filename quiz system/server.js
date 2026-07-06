import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 5500;

// Needed for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

// Serve static files
app.use(express.static(__dirname));

const users = [
  { email: "rachanakn166@gmail.com", password: "12345" },
  { email: "srujanaanand123@gmail.com", password: "srujana123" },
  { email: "rida@gmail.com", password: "rida123" },
  { email: "amulya@gmail.com", password: "amulya123" }
];

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    res.status(200).json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});