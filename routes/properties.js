const express = require('express');
const { Op } = require('sequelize');
const { Property, User } = require('../models');

const router = express.Router();

// GET /api/properties - List with filters
router.get('/', async (req, res) => {
  try {
    const { city, minPrice, maxPrice, propertyType, bedrooms, status, search } = req.query;
    
    const where = {};

    if (city) {
      where.city = { [Op.iLike]: `%${city}%` };
    }
    if (minPrice) {
      where.price = { ...where.price, [Op.gte]: parseInt(minPrice) };
    }
    if (maxPrice) {
      where.price = { ...where.price, [Op.lte]: parseInt(maxPrice) };
    }
    if (propertyType) {
      where.propertyType = propertyType;
    }
    if (bedrooms) {
      where.bedrooms = parseInt(bedrooms);
    }
    if (status) {
      where.status = status;
    }
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { address: { [Op.iLike]: `%${search}%` } },
        { city: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const properties = await Property.findAll({
      where,
      include: [{
        model: User,
        as: 'agent',
        attributes: ['id', 'name', 'email']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ error: 'Failed to fetch properties.' });
  }
});

// GET /api/properties/:id - Single property detail
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id, {
      include: [{
        model: User,
        as: 'agent',
        attributes: ['id', 'name', 'email']
      }]
    });

    if (!property) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    res.json(property);
  } catch (error) {
    console.error('Error fetching property:', error);
    res.status(500).json({ error: 'Failed to fetch property.' });
  }
});

module.exports = router;
