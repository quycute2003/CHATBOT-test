const http = require('http');
const https = require('https');

// Health check configuration
const healthChecks = [
  {
    name: 'Localhost',
    host: 'localhost',
    port: process.env.PORT || 3000,
    path: '/health',
    protocol: 'http',
    timeout: 2000
  },
  {
    name: 'Backend URL',
    host: 'chatbot-ten-alpha-36.vercel.app',
    port: process.env.PORT || 3000,
    path: '/health',
    protocol: 'https',
    timeout: 5000
  }
];

// Function to perform health check
const performHealthCheck = (config) => {
  return new Promise((resolve) => {
    const client = config.protocol === 'https' ? https : http;
    
    const options = {
      hostname: config.host,
      port: config.port,
      path: config.path,
      method: 'GET',
      timeout: config.timeout
    };

    const req = client.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          resolve({
            name: config.name,
            status: result.status === 'OK' ? 'OK' : 'ERROR',
            responseTime: Date.now() - startTime,
            details: result
          });
        } catch (error) {
          resolve({
            name: config.name,
            status: 'ERROR',
            responseTime: Date.now() - startTime,
            details: { error: 'Invalid JSON response' }
          });
        }
      });
    });

    const startTime = Date.now();

    req.on('error', (error) => {
      resolve({
        name: config.name,
        status: 'ERROR',
        responseTime: Date.now() - startTime,
        details: { error: error.message }
      });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({
        name: config.name,
        status: 'TIMEOUT',
        responseTime: config.timeout,
        details: { error: 'Request timeout' }
      });
    });

    req.end();
  });
};

// Main health check function
const runHealthChecks = async () => {
  console.log('Starting health checks...\n');
  
  const results = [];
  
  for (const check of healthChecks) {
    const result = await performHealthCheck(check);
    results.push(result);
    
    const status = result.status === 'OK' ? 'OK' : 'ERROR';
    console.log(`${check.name}: ${status} (${result.responseTime}ms)`);
    
    if (result.status !== 'OK') {
      console.log(`  Details: ${JSON.stringify(result.details)}`);
    }
  }
  
  console.log('\nHealth check summary:');
  const successful = results.filter(r => r.status === 'OK').length;
  const total = results.length;
  console.log(`Successful: ${successful}/${total}`);
  
  if (successful === total) {
    console.log('All services are healthy!');
    process.exit(0);
  } else {
    console.log('Some services are unhealthy!');
    process.exit(1);
  }
};

// Run health checks if this file is executed directly
if (require.main === module) {
  runHealthChecks();
}

module.exports = { runHealthChecks, performHealthCheck };
