const sequelize = require('../config/database');
const User = require('./User');
const Property = require('./Property');
const Lead = require('./Lead');
const Note = require('./Note');

// User - Property associations
User.hasMany(Property, { foreignKey: 'listedBy', as: 'properties' });
Property.belongsTo(User, { foreignKey: 'listedBy', as: 'agent' });

// Property - Lead associations
Property.hasMany(Lead, { foreignKey: 'propertyId', as: 'leads' });
Lead.belongsTo(Property, { foreignKey: 'propertyId', as: 'property' });

// User - Lead associations (assigned agent)
User.hasMany(Lead, { foreignKey: 'agentId', as: 'assignedLeads' });
Lead.belongsTo(User, { foreignKey: 'agentId', as: 'assignedAgent' });

// Lead - Note associations
Lead.hasMany(Note, { foreignKey: 'leadId', as: 'notes' });
Note.belongsTo(Lead, { foreignKey: 'leadId', as: 'lead' });

// User - Note associations
User.hasMany(Note, { foreignKey: 'createdBy', as: 'authoredNotes' });
Note.belongsTo(User, { foreignKey: 'createdBy', as: 'author' });

module.exports = {
  sequelize,
  User,
  Property,
  Lead,
  Note
};
