const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('CaseManagementDB', 'sa', '1234', {
    dialect: 'mssql',
    host: 'DESKTOP-4081BMP',
    port: 1433,
    logging: false,
    dialectOptions: {
        options: {
            encrypt: false,
            trustServerCertificate: true,
        },
    },
});

module.exports = sequelize;
