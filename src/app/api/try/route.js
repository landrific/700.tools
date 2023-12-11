// pages/api/try/route.js

export function get(req, res) {
  res.status(200).json({ message: 'Handling GET request' });
}

export function post(req, res) {
  res.status(200).json({ message: 'Handling POST request' });
}
