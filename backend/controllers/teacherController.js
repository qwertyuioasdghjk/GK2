const Teacher = require('../models/Teacher');
const User = require('../models/User');

const getTeachers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const teachers = await Teacher.find({ isDeleted: false })
      .populate('userId', 'name email phoneNumber address')
      .populate('teacherPositionsId', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Teacher.countDocuments({ isDeleted: false });

    res.json({
      teachers,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTeacher = async (req, res) => {
  try {
    const { name, email, phoneNumber, address, identity, dob, teacherPositionsId, degrees } = req.body;

    const user = new User({
      name, email, phoneNumber, address, identity, dob, role: 'TEACHER'
    });
    const savedUser = await user.save();

    const teacher = new Teacher({
      userId: savedUser._id,
      code: `GV${Math.floor(Math.random() * 10000)}`, // Simple auto-generate code
      startDate: new Date(),
      teacherPositionsId,
      degrees
    });
    
    const savedTeacher = await teacher.save();
    res.status(201).json(savedTeacher);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getTeachers, createTeacher };
