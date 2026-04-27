# Task Manager

A browser-based task management application demonstrating JavaScript closures, rest/default parameters, callbacks, and asynchronous programming.

## Features

- **Add Single Task**: Add a task with optional priority (high, normal, low)
- **Bulk Add**: Add multiple tasks at once using comma-separated values
- **List Tasks**: View all current tasks with their priorities
- **Remove Task**: Delete tasks by index
- **Async Save**: Simulate server save with 1-second delay

## Files

| File | Description |
|------|-------------|
| `taskManager.js` | Core task management logic with closures |
| `index.html` | User interface for task operations |

---

## Technical Explanations

### 1. Closures and State Management

**What is a Closure?**
A closure is a function that "remembers" its lexical environment — the scope where it was created — even after that scope has finished executing.

**How it's used in this project:**

```javascript
function createTaskManager() {
  // Private state - only accessible through returned methods
  let tasks = [];

  return {
    addTask(task, priority = 'normal') {
      tasks.push({ task, priority });
      return `Task "${task}" added`;
    },
    listTasks() {
      return tasks;
    }
  };
}
```

**Key points:**
- `tasks` is declared inside `createTaskManager()` — it's private
- The returned object methods form closures over `tasks`
- They maintain access to `tasks` even after `createTaskManager()` completes
- External code cannot directly access or modify `tasks`

**Benefits:**
- **Encapsulation**: Private data stays private
- **Data hiding**: Prevents accidental interference
- **Stateful functions**: Functions can maintain state without global variables

---

### 2. Rest Parameters and Default Parameters

#### Rest Parameters (`...items`)

The rest parameter collects multiple arguments into an array:

```javascript
addTasks(...items) {
  items.forEach(item => {
    if (item.trim()) {
      tasks.push({ task: item.trim(), priority: 'normal' });
    }
  });
}
```

**Rules:**
- Can only have one rest parameter per function
- Must be the last parameter
- Gathers all remaining arguments into an array

**Usage:**
```javascript
taskManager.addTasks('Task 1', 'Task 2', 'Task 3');
// OR
const newTasks = ['A', 'B', 'C'];
taskManager.addTasks(...newTasks);
```

#### Default Parameters (`priority = 'normal'`)

Default parameters provide fallback values when arguments are omitted:

```javascript
addTask(task, priority = 'normal') {
  // If priority is undefined, use 'normal'
}
```

**Rules:**
- Default parameters should come before rest parameters
- Rest parameters cannot have default values
- `undefined` triggers default; `null` does not

**Usage:**
```javascript
taskManager.addTask('Quick fix');        // priority = 'normal'
taskManager.addTask('Quick fix', 'high'); // priority = 'high'
```

---

### 3. Asynchronous Callbacks and the Event Loop

#### The Callback Pattern

```javascript
saveTasks(callback) {
  setTimeout(() => {
    const data = JSON.stringify(tasks);
    callback(null, data);
  }, 1000);
}
```

**How it works:**
1. `saveTasks` receives a callback function
2. `setTimeout` schedules the callback to run after 1 second
3. After delay, the callback is invoked with the result

#### The Event Loop

```
┌─────────────────────────┐
│      Call Stack         │ ← Executes synchronous code
└─────────────────────────┘
           │
           ▼
┌─────────────────────────┐
│    Callback Queue       │ ← Scheduled async tasks
│  (Task Queue / Message │
│         Queue)          │
└─────────────────────────┘
           │
           ▼ (Event Loop)
┌─────────────────────────┐
│      Web APIs /        │ ← setTimeout, DOM events,
│    Node.js APIs        │   file I/O, etc.
└─────────────────────────┘
```

**Key concepts:**
- **Call Stack**: Executes code synchronously, LIFO order
- **Callback Queue**: Holds async tasks waiting to execute
- **Event Loop**: Monitors the call stack; when empty, pushes from queue to stack

**Important behaviors:**
- Each job runs to completion before the next begins
- Synchronous code always completes before async callbacks
- Multiple `saveTasks` calls execute in order:

```javascript
taskManager.saveTasks((e, d) => console.log('1:', d));
taskManager.saveTasks((e, d) => console.log('2:', d));
taskManager.saveTasks((e, d) => console.log('3:', d));
// Output: 1, 2, 3 (in order, each after 1 second delay)
```

---

## Git Branching Strategy

### Branching Commands

```bash
# Create and switch to a new branch
git checkout -b <branch-name>

# List all branches
git branch

# Switch branches
git checkout main
git checkout <branch-name>

# Delete a merged branch
git branch -d <branch-name>

# Force delete an unmerged branch
git branch -D <branch-name>
```

### Workflow

```
main ──────────────────────────────
  │
  ├── feature-rest-params ──────────► merge (fast-forward)
  │
  ├── feature-callbacks ───────────► merge (three-way)
  │
  └── feature-ui ──────────────────► merge
```

### Merge Types

| Type | When it happens | Result |
|------|-----------------|--------|
| **Fast-forward** | No new commits on main | Branch history linear |
| **Three-way** | Diverged histories | Merge commit created |

### Example Session

```bash
# Start new feature
git checkout -b feature-rest-params

# Make changes and commit
git add taskManager.js
git commit -m "Implement rest parameters"

# Push branch
git push origin feature-rest-params

# Switch to main and merge
git checkout main
git merge feature-rest-params

# Delete branch
git branch -d feature-rest-params
```

---

## Usage

1. Open `index.html` in a browser
2. Enter a task in the input field
3. Select priority (high/normal/low)
4. Click "Add Task" to add
5. Use "Add Multiple Tasks" for bulk input
6. Click "List All Tasks" to view
7. Click "Save Tasks (Async)" to simulate server save

---

## Project Structure

```
task-manager/
├── index.html       # HTML interface
├── taskManager.js   # Core logic (closures, async)
└── README.md        # This file
```