const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.json({
        application: 'Jenkins CI/CD Demo',
        message: 'Application is running successfully!',
        technology: ['Node.js', 'Express', 'Jenkins', 'Docker']
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        application: 'Jenkins CI/CD Demo'
    });
});

module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 3001;

    app.listen(PORT, () => {
        console.log(`Application running on port ${PORT}`);
    });
}
