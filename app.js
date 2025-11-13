const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));

let todos = [];
let nextId = 1;

// Get all todos
app.get('/api/todos', (req, res) => res.json(todos));

// Add new todo
app.post('/api/todos', (req, res) => {
  const todo = { id: nextId++, text: req.body.text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// Toggle done
app.put('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);
  if (!todo) return res.status(404).send('Not found');
  todo.done = !todo.done;
  res.json(todo);
});

// Delete todo
app.delete('/api/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.status(204).end();
});

// Custom 404
app.use((req, res) => res.status(404).send('Not found'));

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
