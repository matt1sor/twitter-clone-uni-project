const passport = require('passport');

const authenticateJwt = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) {
      return res.status(500).send({ message: 'Authentication error', error: err });
    }
    if (!user) {
      return res.status(401).send({ message: 'Unauthorized' });
    }
    req.user = user; 
    next();
  })(req, res, next);
};

module.exports = authenticateJwt;
