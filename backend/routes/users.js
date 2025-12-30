const express = require('express');
const { sanitizeText, isValidName, sanitizeEmail, isValidEmail } = require('../utils/validation');

module.exports = (users) => {
  const router = express.Router();

  router.get('/users', (req, res) => {
    res.json(users);
  });

  router.post('/add-users', (req, res) => {
    const errors = [];

    let { name, cognome, email } = req.body || {};
    name = sanitizeText(name);
    cognome = sanitizeText(cognome);
    email = email !== undefined ? sanitizeEmail(email) : undefined;

    if (!name) errors.push('`name` is required.');
    if (!cognome) errors.push('`cognome` is required.');

    if (name && !isValidName(name)) errors.push('`name` must contain only letters, spaces, apostrophes, or hyphens, max 60 chars.');
    if (cognome && !isValidName(cognome)) errors.push('`cognome` must contain only letters, spaces, apostrophes, or hyphens, max 60 chars.');

    if (email !== undefined) {
      if (!email) {
        errors.push('`email` cannot be empty if provided.');
      } else if (!isValidEmail(email)) {
        errors.push('`email` format is invalid.');
      }
    }

    if (errors.length) {
      return res.status(400).json({ errors });
    }

    const newUser = {
      id: Date.now(),
      name,
      cognome,
      ...(email ? { email } : {}),
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    return res.status(201).json(newUser);
  });

  router.post('/remove-users', (req, res) => {
    const { id } = req.body || {};
    const parsedId = Number(id);

    if (!Number.isFinite(parsedId) || parsedId <= 0) {
      return res.status(400).json({ error: '`id` must be a positive number.' });
    }

    const index = users.findIndex((u) => u.id === parsedId);
    if (index === -1) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const removed = users.splice(index, 1)[0];
    return res.status(200).json({ removed });
  });

  return router;
};
