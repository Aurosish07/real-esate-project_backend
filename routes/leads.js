const express = require('express');
const { Op } = require('sequelize');
const { Lead, Property, User, Note } = require('../models');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// POST /api/leads - Public: Create a new lead (inquiry)
router.post('/', async (req, res) => {
  try {
    const { propertyId, name, email, phone, message, source, budget } = req.body;

    // Validation
    const errors = [];
    if (!propertyId) errors.push('Property ID is required.');
    if (!name || name.trim() === '') errors.push('Name is required.');
    if (!email || email.trim() === '') errors.push('Email is required.');
    if (!phone || phone.trim() === '') errors.push('Phone is required.');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      errors.push('Invalid email format.');
    }

    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const property = await Property.findByPk(propertyId);
    if (!property) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    const lead = await Lead.create({
      propertyId,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message ? message.trim() : '',
      source: source || 'Website',
      budget: budget || null,
      status: 'New',
      priority: 'Warm'
    });

    res.status(201).json(lead);
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Failed to submit inquiry.' });
  }
});

// GET /api/leads - Admin/Agent: List leads (admin sees all, agent sees assigned)
router.get('/', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const { status, priority, search, source } = req.query;
    const where = {};

    // Agent sees only their assigned leads, admin sees all
    if (req.user.role === 'agent') {
      where.agentId = req.user.id;
    }

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (source) where.source = source;

    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { phone: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const leads = await Lead.findAll({
      where,
      include: [
        {
          model: Property,
          as: 'property',
          attributes: ['id', 'title', 'city', 'price', 'propertyType']
        },
        {
          model: User,
          as: 'assignedAgent',
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(leads);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Failed to fetch leads.' });
  }
});

// GET /api/leads/stats/summary - Dashboard stats (MUST be before /:id)
router.get('/stats/summary', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const where = {};
    if (req.user.role === 'agent') {
      where.agentId = req.user.id;
    }

    const leads = await Lead.findAll({ where });
    const total = leads.length;
    const byStatus = {};
    const byPriority = {};
    const bySource = {};

    leads.forEach(lead => {
      byStatus[lead.status] = (byStatus[lead.status] || 0) + 1;
      byPriority[lead.priority] = (byPriority[lead.priority] || 0) + 1;
      bySource[lead.source] = (bySource[lead.source] || 0) + 1;
    });

    const closedCount = byStatus['Closed'] || 0;
    const lostCount = byStatus['Lost'] || 0;
    const conversionRate = total > 0 ? ((closedCount / (total - lostCount)) * 100).toFixed(1) : 0;

    res.json({ total, byStatus, byPriority, bySource, conversionRate });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats.' });
  }
});

// GET /api/leads/agents/list - Get list of agents (MUST be before /:id)
router.get('/agents/list', requireAuth, requireRole('admin'), async (req, res) => {
  try {
    const agents = await User.findAll({
      where: { role: ['admin', 'agent'] },
      attributes: ['id', 'name', 'email', 'role']
    });
    res.json(agents);
  } catch (error) {
    console.error('Error fetching agents:', error);
    res.status(500).json({ error: 'Failed to fetch agents.' });
  }
});

// GET /api/leads/:id - Admin/Agent: Get lead detail with notes
router.get('/:id', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id, {
      include: [
        {
          model: Property,
          as: 'property',
          attributes: ['id', 'title', 'city', 'price', 'propertyType', 'address', 'imageUrl']
        },
        {
          model: User,
          as: 'assignedAgent',
          attributes: ['id', 'name', 'email']
        },
        {
          model: Note,
          as: 'notes',
          include: [{
            model: User,
            as: 'author',
            attributes: ['id', 'name', 'role']
          }],
          order: [['createdAt', 'DESC']]
        }
      ]
    });

    if (!lead) {
      return res.status(404).json({ error: 'Lead not found.' });
    }

    // Agent can only view their assigned leads
    if (req.user.role === 'agent' && lead.agentId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied.' });
    }

    res.json(lead);
  } catch (error) {
    console.error('Error fetching lead:', error);
    res.status(500).json({ error: 'Failed to fetch lead details.' });
  }
});

// PUT /api/leads/:id - Admin/Agent: Update lead
router.put('/:id', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const { status, priority, agentId } = req.body;
    const validStatuses = ['New', 'Contacted', 'Visit', 'Negotiation', 'Closed', 'Lost'];
    const validPriorities = ['Hot', 'Warm', 'Cold'];

    const lead = await Lead.findByPk(req.params.id);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found.' });
    }

    // Agent can only update their assigned leads
    if (req.user.role === 'agent' && lead.agentId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied.' });
    }

    if (status) {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
      }
      lead.status = status;
    }

    if (priority) {
      if (!validPriorities.includes(priority)) {
        return res.status(400).json({ error: `Invalid priority. Must be one of: ${validPriorities.join(', ')}` });
      }
      lead.priority = priority;
    }

    // Only admin can assign agents
    if (agentId !== undefined && req.user.role === 'admin') {
      if (agentId === null || agentId === '') {
        lead.agentId = null;
      } else {
        const agent = await User.findByPk(agentId);
        if (!agent) {
          return res.status(404).json({ error: 'Agent not found.' });
        }
        lead.agentId = agentId;
      }
    }

    await lead.save();

    const updatedLead = await Lead.findByPk(lead.id, {
      include: [
        {
          model: Property,
          as: 'property',
          attributes: ['id', 'title', 'city', 'price', 'propertyType']
        },
        {
          model: User,
          as: 'assignedAgent',
          attributes: ['id', 'name', 'email']
        }
      ]
    });

    res.json({ success: true, lead: updatedLead });
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Failed to update lead.' });
  }
});

// DELETE /api/leads/:id - Admin only: Delete a lead
router.delete('/:id', requireAuth, requireRole('admin'), async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found.' });
    }

    // Delete associated notes first
    await Note.destroy({ where: { leadId: lead.id } });
    await lead.destroy();

    res.json({ success: true, message: 'Lead deleted successfully.' });
  } catch (error) {
    console.error('Error deleting lead:', error);
    res.status(500).json({ error: 'Failed to delete lead.' });
  }
});

// POST /api/leads/:id/notes - Add a note to a lead
router.post('/:id/notes', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'Note content is required.' });
    }

    const lead = await Lead.findByPk(req.params.id);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found.' });
    }

    // Agent can only add notes to their assigned leads
    if (req.user.role === 'agent' && lead.agentId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied.' });
    }

    const note = await Note.create({
      content: content.trim(),
      leadId: lead.id,
      createdBy: req.user.id
    });

    const noteWithAuthor = await Note.findByPk(note.id, {
      include: [{
        model: User,
        as: 'author',
        attributes: ['id', 'name', 'role']
      }]
    });

    res.status(201).json(noteWithAuthor);
  } catch (error) {
    console.error('Error adding note:', error);
    res.status(500).json({ error: 'Failed to add note.' });
  }
});

module.exports = router;
