import { TaskManager } from './services/taskManager';

const manager = new TaskManager();

const command = process.argv[2];

switch (command) {
  case 'add':
    const title = process.argv[3];
    const description = process.argv[4];
    const priority = process.argv[5] as 'high' | 'medium' | 'low';

    if (!title || !description || !priority) {
      console.log('Usage: add "title" "desc" high|medium|low');
      break;
    }

    manager.addTask(title, description, priority);
    break;

  case 'list':
    const tasks = manager.listTasks();

    if (tasks.length === 0) {
      console.log('No tasks found');
      break;
    }

    tasks.forEach(task => {
      console.log(`
ID: ${task.id}
Title: ${task.title}
Priority: ${task.priority}
Completed: ${task.completed}
Created: ${task.createdAt}
------------------------`);
    });
    break;

  case 'complete':
    manager.completeTask(process.argv[3]);
    break;

  case 'delete':
    manager.deleteTask(process.argv[3]);
    break;

  default:
    console.log(`
Commands:
add "title" "desc" high|medium|low
list
complete <id>
delete <id>
`);
}