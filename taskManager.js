/**
 * Task Manager - Demonstrates closures, rest/default parameters, and callbacks
 */

function createTaskManager() {
  // Private state - only accessible through returned methods
  let tasks = [];

  return {
    /**
     * Add a single task with optional priority
     * @param {string} task - The task description
     * @param {string} priority - Priority level (default: 'normal')
     */
    addTask(task, priority = 'normal') {
      if (task && task.trim()) {
        tasks.push({
          task: task.trim(),
          priority: priority,
          createdAt: new Date().toISOString()
        });
        return `Task "${task}" added with priority: ${priority}`;
      }
      return 'Task cannot be empty';
    },

    /**
     * Add multiple tasks using rest parameters
     * Demonstrates: ...items gathers all arguments into an array
     * @param {...string} items - Variable number of task items
     */
    addTasks(...items) {
      const added = [];
      items.forEach(item => {
        if (item && item.trim()) {
          tasks.push({
            task: item.trim(),
            priority: 'normal',
            createdAt: new Date().toISOString()
          });
          added.push(item.trim());
        }
      });
      return `Added ${added.length} tasks: ${added.join(', ')}`;
    },

    /**
     * List all current tasks
     * @returns {array} Array of all tasks
     */
    listTasks() {
      if (tasks.length === 0) {
        return 'No tasks available';
      }
      return tasks.map((t, i) => `${i}: [${t.priority}] ${t.task}`).join('\n');
    },

    /**
     * Remove a task by index
     * @param {number} index - Index of the task to remove
     */
    removeTask(index) {
      if (index >= 0 && index < tasks.length) {
        const removed = tasks.splice(index, 1)[0];
        return `Removed task: ${removed.task}`;
      }
      return `Invalid index: ${index}. Tasks range: 0-${tasks.length - 1}`;
    },

    /**
     * Simulate asynchronous save operation
     * Demonstrates: Callback pattern, setTimeout, event loop
     * @param {function} callback - Function to call after save completes
     */
    saveTasks(callback) {
      // Simulate server delay using setTimeout
      // setTimeout schedules a task on the Callback Queue
      // The Event Loop processes it when the call stack is empty
      setTimeout(() => {
        const data = JSON.stringify(tasks, null, 2);
        callback(null, data);
      }, 1000); // 1 second delay
    }
  };
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createTaskManager };
}