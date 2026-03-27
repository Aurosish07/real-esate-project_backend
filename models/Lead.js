const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lead = sequelize.define('Lead', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { isEmail: true }
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('New', 'Contacted', 'Visit', 'Negotiation', 'Closed', 'Lost'),
    defaultValue: 'New'
  },
  priority: {
    type: DataTypes.ENUM('Hot', 'Warm', 'Cold'),
    defaultValue: 'Warm'
  },
  source: {
    type: DataTypes.ENUM('Website', 'Referral', 'Walk-in', 'Social Media', 'Phone', 'Other'),
    defaultValue: 'Website'
  },
  budget: {
    type: DataTypes.STRING,
    allowNull: true
  },
  propertyId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'properties',
      key: 'id'
    }
  },
  agentId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  timestamps: true,
  tableName: 'leads'
});

module.exports = Lead;
