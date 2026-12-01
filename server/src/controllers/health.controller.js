export function getHealth(req, res) {
  res.status(200).json({
    status: 'ok',
    message: 'Safe Community Kenya API is running',
    timestamp: new Date().toISOString(),
  });
}
