import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

const allUsers = [
  { id: 1, name: "Alice", age: 28, location: "New York", plan: "premium" },
  { id: 2, name: "Bob", age: 35, location: "London", plan: "basic" },
  { id: 3, name: "Charlie", age: 28, location: "London", plan: "premium" },
  { id: 4, name: "Diana", age: 42, location: "New York", plan: "free" },
  { id: 5, name: "Edward", age: 35, location: "Paris", plan: "premium" },
];

app.use(cors());
app.use(express.json());

app.get("/api/data", (req, res) => {
  const response = {
    sudhakar: {
      age: 24,
    },
  };
  return res.json(response);
});

app.post("/api/getUserWithDetails", (req, res) => {
  const { id, name, age } = req.body;

  let filteredUsers = allUsers.filter((user) => {
    return user.id !== id;
  });

  filteredUsers = filteredUsers.filter((user) => {
    return user.name !== name;
  });

  filteredUsers = filteredUsers.filter((user) => {
    return user.age !== age;
  });
  return res.status(200).json(filteredUsers);
});

app.listen(PORT, () => {
  console.log("server is listening in port");
});
