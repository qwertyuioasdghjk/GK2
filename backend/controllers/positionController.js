const TeacherPosition = require('../models/TeacherPosition');

const getPositions = async (req, res) => {
  try {
    const positions = await TeacherPosition.find({ isActive: true, isDeleted: false });
    res.json(positions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPositions };
