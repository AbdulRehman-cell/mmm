const express = require('express');
const Department = require('../models/Department');
const router = express.Router();

// GET /api/departments - list all departments
router.get('/', async (req, res) => {
  try {
    const departments = await Department.find().lean();
    res.json(departments);
  } catch (err) {
    console.error('GET /api/departments error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/departments/:id - get single department by id
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid department ID' });
    }
    const department = await Department.findById(id).lean();
    if (!department) {
      return res.status(404).json({ error: 'Department not found' });
    }
    res.json(department);
  } catch (err) {
    console.error(`GET /api/departments/${req.params.id} error:`, err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/departments - create new department
router.post('/', async (req, res) => {
  try {
    const { name, head, description } = req.body;
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Name is required and must be a non-empty string' });
    }
    if (typeof head !== 'string' || !head.trim()) {
      return res.status(400).json({ error: 'Head is required and must be a non-empty string' });
    }
    if (typeof description !== 'string' || !description.trim()) {
      return res.status(400).json({ error: 'Description is required and must be a non-empty string' });
    }

    const department = new Department({
      name: name.trim(),
      head: head.trim(),
      description: description.trim()
    });

    await department.save();
    res.status(201).json(department);
  } catch (err) {
    console.error('POST /api/departments error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/departments/:id - update department
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid department ID' });
    }
    const { name, head, description } = req.body;

    const updateData = {};
    if (typeof name === 'string' && name.trim()) updateData.name = name.trim();
    if (typeof head === 'string' && head.trim()) updateData.head = head.trim();
    if (typeof description === 'string' && description.trim()) updateData.description = description.trim();

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: 'At least one valid field (name, head, description) must be provided to update' });
    }

    const updated = await Department.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
      lean: true
    });

    if (!updated) {
      return res.status(404).json({ error: 'Department not found' });
    }

    res.json(updated);
  } catch (err) {
    console.error(`PUT /api/departments/${req.params.id} error:`, err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/departments/:id - delete department
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid department ID' });
    }

    const deleted = await Department.findByIdAndDelete(id).lean();
    if (!deleted) {
      return res.status(404).json({ error: 'Department not found' });
    }

    res.json({ message: 'Department deleted successfully' });
  } catch (err) {
    console.error(`DELETE /api/departments/${req.params.id} error:`, err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;