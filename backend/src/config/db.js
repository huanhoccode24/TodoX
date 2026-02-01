import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// // Khởi tạo Pool để quản lý các kết nối tới Postgres
// const pool = new Pool({
//   user: 'postgres',         // Tên user (mặc định là postgres)
//   host: 'localhost',        // Chạy trên máy cá nhân là localhost
//   database: 'todoX',      // Tên Database bạn đã tạo trong pgAdmin
//   password: '123', // Mật khẩu bạn đặt khi cài PostgreSQL
//   port: 5432,               // Cổng mặc định của Postgres
// });

const sequelize = new Sequelize(
  process.env.DB_DATABASE, 
  process.env.DB_USER,     
  process.env.DB_PASSWORD, 
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',    // Khai báo là dùng Postgres
    logging: false,         // Tắt bớt log SQL cho đỡ rối mắt
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false // Giúp vượt qua lỗi chứng chỉ trên Render
      }
    }
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Sequelize: Kết nối PostgreSQL thành công!');
    
    // Dòng Code First quan trọng: Tự động tạo bảng dựa trên Model
    await sequelize.sync({ alter: true }); // Sử dụng 'alter' để cập nhật bảng nếu có thay đổi
    console.log('Database & Tables đã được đồng bộ.');
  } catch (error) {
    console.error('Lỗi kết nối Sequelize:', error.message);
    process.exit(1); // Thoát ứng dụng nếu không kết nối được DB
  }
};

export default sequelize;