// Centralise le traitement des erreurs pour éviter d'avoir des blocs try/catch répétitifs 
// partout et assurer que l'utilisateur reçoit toujours un JSON clair au lieu d'une page d'erreur brute.
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  console.error(`[ERROR] ${req.method} ${req.path} - ${err.message}`);

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Erreur interne du serveur.',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route introuvable : ${req.originalUrl}`,
  });
};

module.exports = { errorHandler, notFound };
