const jwt = require('jsonwebtoken');

// Ce middleware intercepte la requête avant qu'elle n'atteigne le contrôleur 
// pour vérifier si l'utilisateur possède un token valide, garantissant que 
// seules les personnes autorisées peuvent accéder aux données sensibles (ex: réservations).
const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Accès refusé. Token requis.',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token invalide ou expiré.',
    });
  }
};

module.exports = { protect };
