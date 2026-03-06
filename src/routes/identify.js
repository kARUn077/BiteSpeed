const { Router } = require('express');
const { identifyController } = require('../controllers/identifyController');

const identifyRouter = Router();

// GET request - Show API documentation
identifyRouter.get('/identify', (req, res) => {
  res.status(200).json({
    message: 'BiteSpeed Identity Reconciliation API',
    status: 'running',
    endpoint: '/identify',
    method: 'POST',
    description: 'Identifies and consolidates customer contact information',
    requestBody: {
      email: 'string (optional)',
      phoneNumber: 'string (optional)'
    },
    responseBody: {
      contact: {
        primaryContatctId: 'number',
        emails: 'string[]',
        phoneNumbers: 'string[]',
        secondaryContactIds: 'number[]'
      }
    },
    example: {
      request: {
        email: 'customer@example.com',
        phoneNumber: '9876543210'
      },
      response: {
        contact: {
          primaryContatctId: 1,
          emails: ['customer@example.com'],
          phoneNumbers: ['9876543210'],
          secondaryContactIds: []
        }
      }
    }
  });
});

// POST request - Identify endpoint
identifyRouter.post('/identify', (req, res) => identifyController.identify(req, res));

module.exports = { identifyRouter };
