// const Task = require("../models/Task")

// exports.createTask = async (req, res) => {
//     console.log(req.header)
//     const task = await Task.create({
//         ...req.body,
//         createdBy: req.user.id
//     })
//     res.status(201).json(task)
// }

// exports.getTask = async (req, res) => {
//     const tasks = await Task.find({ createdBy: req.user.id })
//     res.json(tasks)
// }

// exports.updateTask = async (req, res) => {
//     const task = await Task.findById(req.params.id)

//     if (!task) return res.status(404).json({ message: "Task not found" })
    
//     if (task.createdBy.toString() !== req.user.id)
//         return res.status(403).json({ message: "Not Allowed" })

//     Object.assign(task, req.body)
//     await task.save()

//     res.json(task)
// }

// exports.deleteTask = async (req, res) => {
//     const task = await Task.findById(req.params.id)

//     if (!task) return res.status(404).json({ message: "Task not found"})
    
//     if (res.user.role !== "admin" && task.createdBy.toString() !== req.user.id)
//         return res.status(403).json({ message: "Not allowed" })

//     await task.deleteOne()
//     res.json({ message: "Task deleted" })
// }



const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Error creating task" });
  }
};


exports.getTask = async (req, res) => {
  const tasks = await Task.find({ createdBy: req.user.id });
  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json({ message: "Task not found" });

  if (task.createdBy.toString() !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });

  Object.assign(task, req.body);
  await task.save();

  res.json(task);
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json({ message: "Task not found" });

  if (req.user.role !== "admin" && task.createdBy.toString() !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });

  await task.deleteOne();
  res.json({ message: "Task deleted" });
};





// const Task = require("../models/Task");

// // CREATE TASK
// exports.createTask = async (req, res) => {
//   try {
//     const { title, description, dueDate } = req.body;

//     if (!title) {
//       return res.status(400).json({ message: "Title is required" });
//     }

//     const task = await Task.create({
//       title,
//       description,
//       dueDate,
//       createdBy: req.user.id
//     });

//     res.status(201).json(task);

//   } catch (error) {
//     res.status(500).json({ message: "Error creating task", error });
//   }
// };

// // GET USER TASKS
// exports.getTask = async (req, res) => {
//   try {
//     const tasks = await Task.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
//     res.json(tasks);

//   } catch (error) {
//     res.status(500).json({ message: "Error fetching tasks", error });
//   }
// };

// // UPDATE TASK
// exports.updateTask = async (req, res) => {
//   try {
//     const task = await Task.findById(req.params.id);

//     if (!task)
//       return res.status(404).json({ message: "Task not found" });

//     if (task.createdBy.toString() !== req.user.id)
//       return res.status(403).json({ message: "Not allowed" });

//     const { title, description, dueDate } = req.body;

//     if (title !== undefined) task.title = title;
//     if (description !== undefined) task.description = description;
//     if (dueDate !== undefined) task.dueDate = dueDate;

//     await task.save();

//     res.json(task);

//   } catch (error) {
//     res.status(500).json({ message: "Error updating task", error });
//   }
// };

// // DELETE TASK
// exports.deleteTask = async (req, res) => {
//   try {
//     const task = await Task.findById(req.params.id);

//     if (!task)
//       return res.status(404).json({ message: "Task not found" });

//     // RBAC: admin can delete any, user only own
//     if (req.user.role !== "admin" && task.createdBy.toString() !== req.user.id)
//       return res.status(403).json({ message: "Not allowed" });

//     await task.deleteOne();

//     res.json({ message: "Task deleted" });

//   } catch (error) {
//     res.status(500).json({ message: "Error deleting task", error });
//   }
// };
