// pages/api/example.js

export default function handler(req, res) {
  // Get the current date and time
  const currentTime = new Date().toLocaleString();

  // Respond with a JSON object containing the current time
  res.status(200).json({ currentTime });
}
