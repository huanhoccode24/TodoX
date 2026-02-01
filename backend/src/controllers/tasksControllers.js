import { Op } from "sequelize";
import Task from "../models/Task.js";

export const getAllTasks = async (req, res) => {
  const { filter = "today" } = req.query;
  const now = new Date();
  let startDate;

  switch (filter) {
    case "today": {
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // Bắt đầu ngày hôm nay: 2026-2-2 00:00:00
      break;
    }

    case "week": {
      const mondayDate =
        now.getDate() - (now.getDay() - 1 - (now.getDay() === 0 ? 7 : 0));
      startDate = new Date(now.getFullYear(), now.getMonth(), mondayDate);
      break;
    }

    case "month": {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    }
    case "year": {
      startDate = new Date(now.getFullYear(), 0, 1);
      break;
    }
    case "all":
    default: {
      startDate = null;
    }
  }

  // const query = startDate ? { createdAt: { $gte: startDate } } : {};
  const query = startDate ? { createdAt: { [Op.gte]: startDate } } : {};

  try {
    const [tasks, activeCount, completedCount] = await Promise.all([
      Task.findAll({
        where: query,
        order: [["createdAt", "DESC"]],
      }),
      Task.count({
        where: { ...query, status: "DOING" },
      }),
      Task.count({
        where: { ...query, status: "COMPLETED" },
      }),
    ]);

    res.status(200).json({
      tasks,
      activeCount,
      completedCount,
    });
  } catch (error) {
    console.error("Lỗi khi lấy danh sách công việc:", error);
    res
      .status(500)
      .json({ message: "Lỗi máy chủ khi lấy danh sách công việc." });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title } = req.body;
    const newTask = await Task.create({ title });
    res.status(201).json(newTask);
  } catch (error) {
    console.error("Lỗi khi tạo công việc mới:", error);
    res.status(500).json({ message: "Lỗi máy chủ khi tạo công việc mới." });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, status } = req.body;

    const updateData = { title, status };

    // nghiệp vụ chuẩn
    if (status === "COMPLETED") {
      updateData.completedAt = new Date();
    } else if (status === "DOING") {
      updateData.completedAt = null;
    }

    const [rowsUpdated] = await Task.update(updateData, {
      where: { id },
    });

    if (rowsUpdated === 0) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy công việc để cập nhật." });
    }

    const updatedTask = await Task.findByPk(id);
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Lỗi cập nhật:", error);
    res.status(500).json({ message: "Lỗi máy chủ." });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteRows = await Task.destroy({
      where: { id: id },
    });

    if (deleteRows === 0) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy công việc để xóa." });
    }

    res.status(200).json({ message: "Công việc đã được xóa thành công." });
  } catch (error) {
    console.error("Lỗi khi xóa công việc:", error);
    res.status(500).json({ message: "Lỗi máy chủ khi xóa công việc." });
  }
};
