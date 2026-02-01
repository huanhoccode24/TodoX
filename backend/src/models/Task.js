import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Task = sequelize.define('Task', {
  // Tự động có cột 'id' là khóa chính
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
    }
  },
  status: {
    type: DataTypes.ENUM('DOING', 'COMPLETED'),
    defaultValue: 'DOING'
  },
  completedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  timestamps: true // Tự động tạo createdAt và updatedAt cho bạn
});

export default Task;