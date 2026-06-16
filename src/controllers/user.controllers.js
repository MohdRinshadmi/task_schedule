import logger from "../utils/logger.js";

let tasks = []; // In-memory task storage

export const createTask = (req, res) => {
  // Create a new task
  logger.info("Creating a new task", req, res); // Log task creation
  logger.debug("Request body:", req.body); // Log request body for debugging
  const { name, schedule, description } = req.body; // Destructure request body

  if (!name || !schedule) {
    // Validate required fields
    return res.status(400).json({ error: 1000 }); // Return 400 if validation fails
  } // End of validation

    // Check for duplicate task
  const isDuplicate = tasks.some(
    (task) =>
      task.name === name &&
      task.schedule === schedule &&
      task.description === description
  );
  if (isDuplicate) {
    throw { code: 1003 }; // Conflict error for duplicate task
  }
  
  const task = {
    // Create new task object
    id: tasks.length + 1, // Simple ID generation
    name, // Task name
    schedule, // Task schedule
    description, // Task description
  }; // End of task object
  tasks.push(task); // Add task to in-memory storage
  res.status(201).json(task); // Return created task with 201 status
}; // function end

export const editTask = (req, res) => {
  // Edit an existing task
  const { id } = req.params; // Get task ID from URL parameters
  const { name, schedule, description } = req.body; // Destructure request body

  const task = tasks.find((t) => t.id === parseInt(id)); // Find task by ID
  logger.debug(`Task lookup for id=${id}:`, task); // Log the found task for debugging
  if (!task) {
    // If task not found
    return res.status(404).json({ error: 1001 }); // Return 404 error
  } else if (!name && !schedule) {
    // Validate at least one field to update
    return res // Return 400 if validation fails
      .status(400) // Bad Request
      .json({ error: 1002 }); // Error message
  } // End of validation

  // Update task fields if provided

  Object.assign(
    // Merge updates into the existing task object
    task, // Target object
    name && { name }, // Only update if name is provided
    schedule && { schedule }, // Only update if schedule is provided
    description && { description } // Only update if description is provided
  ); // End of Object.assign

  res.json(task); // Return updated task
}; // function end

export const deleteTask = (req, res) => {
  // Delete a task
  const { id } = req.params; // Get task ID from URL parameters

  const taskIndex = tasks.findIndex((t) => t.id === parseInt(id)); // Find task index by ID
  if (taskIndex === -1) {
    // If task not found
    return res.status(404).json({ error: 1001 }); // Return 404 error
  } // End of validation

  tasks.splice(taskIndex, 1); // Remove task from in-memory storage
  res.status(204).send(); // Return 204 No Content
}; // function end

export const getAllTasks = (req, res) => {
  // Get all tasks
  res.json(tasks); // Return all tasks as JSON
}; // function end

export const getTaskById = (req, res) => {
    console.log("getTaskById", req.params?.id);
    
  // Get task by ID
    const { id } = req.params; // Get task ID from URL parameters
    logger.debug(`Task lookup for id=${id}:`, task); // Log the found task for debugging
  const task = tasks.find((t) => t.id === parseInt(id)); // Find task by ID
  if (!task) {
    // If task not found
    return res.status(404).json({ error: "Task not found" }); // Return 404 error
  }
  res.json(task); // Return found task as JSON
}; // function end
