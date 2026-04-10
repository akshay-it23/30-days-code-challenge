import { Task } from '../models/task.interface';
import { readTasks, writeTasks } from '../utils/fileHandler';
import { randomUUID } from 'crypto';

export class TaskManager {
  private tasks: Task[] = [];

  constructor() {
    this.tasks = readTasks();
  }

  addTask(title: string, description: string, priority: Task['priority']): void {
    const newTask: Task = {
      id: randomUUID(),
      title,
      description,
      priority,
      completed: false,
      createdAt: new Date(),
    };

    this.tasks.push(newTask);
    this.saveTasks();

    console.log('Task added ✅');
  }

  listTasks(): Task[] {
    return this.tasks;
  }

  completeTask(id: string): void {
    const task = this.tasks.find(t => t.id === id);

    if (!task) {
      console.log('Task not found ❌');
      return;
    }

    task.completed = true;
    this.saveTasks();

    console.log('Task completed ✅');
  }

  deleteTask(id: string): void {
    const prevLength = this.tasks.length;
    this.tasks = this.tasks.filter(t => t.id !== id);

    if (this.tasks.length === prevLength) {
      console.log('Task not found ❌');
      return;
    }

    this.saveTasks();

    console.log('Task deleted 🗑️');
  }

  saveTasks(): void {
    writeTasks(this.tasks);
  }
}