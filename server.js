const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'Dummy Atradius API is running' });
});

// OAuth2 token endpoint
app.post('/authenticate/v2/tokens', (req, res) => {
  const authHeader = req.headers['authorization'] || '';
  if (!authHeader.startsWith('Basic ')) {
    return res.status(401).json({ error: 'Missing Basic auth' });
  }
  res.json({
    token_type: 'Bearer',
    access_token: 'dummy-token-abc123',
    expires_in: 3600
  });
});

// Cover data GET endpoint
app.get('/credit-insurance/cover-management/v1/covers', (req, res) => {
  const token = req.headers['authorization'];
  const { customerId, policyId } = req.query;

  if (token !== 'Bearer dummy-token-abc123') {
    return res.status(401).json({ error: 'Invalid token' });
  }

  res.json({
    data: [{
      coverId: 78901,
      policyId: policyId || '984635',
      buyerId: 456789,
      buyerName: 'Test Customer GmbH',
      coverStatus: 'Approved',
      decisionCode: 'FULL',
      customerReferenceNumber: customerId || '0013707253',
      totalDecision: {
        decisionAmtInPolicyCurrency: '50000'
      }
    }]
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Dummy API running on port ${PORT}`);
});
