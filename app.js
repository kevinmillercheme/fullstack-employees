import express from "express";
import {
    createEmployee,
    getEmployees,
    getEmployee,
    updateEmployee,
    deleteEmployee,
} from "./db/queries/employees.js";

const app = express();
export default app;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the Fullstack Employees API.");
});

app.get("/employees", async (req, res) => {
  const employees = await getEmployees();
  res.json(employees);
});

app.post("/employees", async (req, res, next) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).send("Request body is required");
    }

    const { name, birthday, salary } = req.body;

    if (!name || !birthday || !salary) {
      return res.status(400).send("Missing required field");
    }

    const newEmployee = await createEmployee({ name, birthday, salary });
    res.status(201).json(newEmployee);
  } catch (err) {
    next(err);
  }
});

app.get("/employees/:id", async (req, res) => {
  const employee = await getEmployee(req.params.id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.json(employee);
});

app.delete("/employees/:id", async (req, res) => {
  const deleted = await deleteEmployee(req.params.id);

  if (!deleted) {
    return res.status(404).send("Employee not found");
  }

  res.sendStatus(204);
});

app.put("/employees/:id", async (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request body is required");
  }

  const { name, birthday, salary } = req.body;

  if (!name || !birthday || !salary) {
    return res.status(400).send("Missing required field");
  }

  const updated = await updateEmployee({
    id: req.params.id,
    name,
    birthday,
    salary,
  });

  if (!updated) {
    return res.status(404).send("Employee not found");
  }

  res.status(200).json(updated);
});