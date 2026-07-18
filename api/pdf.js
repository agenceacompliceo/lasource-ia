export default function handler(req, res) {
  res.status(410).json({ error: 'This endpoint has been removed.' });
}
