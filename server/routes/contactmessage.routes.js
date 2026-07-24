const express = require('express')
const ContactMessage = require('../models/ContactMessage')
const router = express.Router()

// GET /api/contactmessages - list all contact messages
router.get('/', async (req, res) => {
  try {
    const messages = await ContactMessage.find()
    res.json(messages)
  } catch (error) {
    console.error('GET /api/contactmessages error:', error)
    res.status(500).json({ message: 'Server error while fetching contact messages' })
  }
})

// GET /api/contactmessages/:id - get one contact message by id
router.get('/:id', async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id)
    if (!message) return res.status(404).json({ message: 'Contact message not found' })
    res.json(message)
  } catch (error) {
    console.error('GET /api/contactmessages/:id error:', error)
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Contact message not found' })
    }
    res.status(500).json({ message: 'Server error while fetching contact message' })
  }
})

// POST /api/contactmessages - create a new contact message
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof subject !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({ message: 'All fields (name, email, subject, message) are required and must be non-empty strings' })
    }
    const newMessage = new ContactMessage({ name: name.trim(), email: email.trim(), subject: subject.trim(), message: message.trim() })
    const savedMessage = await newMessage.save()
    res.status(201).json(savedMessage)
  } catch (error) {
    console.error('POST /api/contactmessages error:', error)
    res.status(500).json({ message: 'Server error while creating contact message' })
  }
})

// PUT /api/contactmessages/:id - update a contact message by id
router.put('/:id', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body
    // Validate input if present
    const updateData = {}
    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ message: 'If provided, name must be a non-empty string' })
      }
      updateData.name = name.trim()
    }
    if (email !== undefined) {
      if (typeof email !== 'string' || !email.trim()) {
        return res.status(400).json({ message: 'If provided, email must be a non-empty string' })
      }
      updateData.email = email.trim()
    }
    if (subject !== undefined) {
      if (typeof subject !== 'string' || !subject.trim()) {
        return res.status(400).json({ message: 'If provided, subject must be a non-empty string' })
      }
      updateData.subject = subject.trim()
    }
    if (message !== undefined) {
      if (typeof message !== 'string' || !message.trim()) {
        return res.status(400).json({ message: 'If provided, message must be a non-empty string' })
      }
      updateData.message = message.trim()
    }
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: 'At least one field (name, email, subject, message) must be provided for update' })
    }

    const updatedMessage = await ContactMessage.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true })
    if (!updatedMessage) return res.status(404).json({ message: 'Contact message not found' })
    res.json(updatedMessage)
  } catch (error) {
    console.error('PUT /api/contactmessages/:id error:', error)
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Contact message not found' })
    }
    res.status(500).json({ message: 'Server error while updating contact message' })
  }
})

// DELETE /api/contactmessages/:id - delete a contact message by id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id)
    if (!deleted) return res.status(404).json({ message: 'Contact message not found' })
    res.json({ message: 'Contact message deleted' })
  } catch (error) {
    console.error('DELETE /api/contactmessages/:id error:', error)
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Contact message not found' })
    }
    res.status(500).json({ message: 'Server error while deleting contact message' })
  }
})

module.exports = router