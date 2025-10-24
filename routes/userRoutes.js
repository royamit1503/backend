import express from 'express';
const router = express.Router();
import userData from '../models/userDataModels.js';

// CREATE A NEW USER
router.post('/', async (req, res) => {
  console.log(req.body);
  const { title, content } = req.body;

  try {
    const savedUser = await userData.create({ title, content });
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL USERS
router.get('/', async(req, res) => {
  try {
    const alluser = await userData.find();

    res.status(200).json(alluser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})

// GET A USER BY ID
router.get('/:id', async (req, res) => {
  try {
    const userbyId = await userData.findById(req.params.id);
    res.status(200).json(userbyId);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})

// DELETE A USER BY ID
router.delete('/:id', async (req, res) => {
  try {
    const deleteuser = await userData.findByIdAndDelete(req.params.id);
    if (!deleteuser) return res.status(404).json({ message: 'User not found' });
    res.status(200).json({ message: 'Deleted successfully', user: deleteuser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// UPDATE A USER BY ID
router.patch('/edit/:id', async (req, res) => {
  // const { title, content } = req.body;

  try {
    const updateuser = await userData.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updateuser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
