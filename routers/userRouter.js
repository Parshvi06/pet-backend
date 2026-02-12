const express = require('express');
const Model = require('../models/userModel');
const jwt = require('jsonwebtoken');

const router = express.Router();

/* ================= SIGNUP ================= */
router.post('/add', async (req, res) => {
  try {
    const newUser = await new Model(req.body).save();

    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '1h' }
    );

    res.status(200).json({
      token,
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Signup failed' });
  }
});


/* ================= GET ALL USERS ================= */
router.get('/getall', async (req, res) => {
  try {
    const result = await Model.find();
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});


/* ================= GET BY EMAIL ================= */
router.get('/getbyemail/:email', async (req, res) => {
  try {
    const result = await Model.findOne({ email: req.params.email });
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});


/* ================= GET BY ID ================= */
router.get('/getbyid/:id', async (req, res) => {
  try {
    const result = await Model.findById(req.params.id);
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});


/* ================= UPDATE ================= */
router.put('/update/:id', async (req, res) => {
  try {
    const result = await Model.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});


/* ================= DELETE ================= */
router.delete('/delete/:id', async (req, res) => {
  try {
    const result = await Model.findByIdAndDelete(req.params.id);
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});


/* ================= LOGIN ================= */
router.post('/authenticate', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Model.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: 'Wrong password' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '1h' }
    );

    res.status(200).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Login failed' });
  }
});

module.exports = router;
