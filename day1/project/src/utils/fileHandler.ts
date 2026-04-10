import fs from 'fs';
import path from 'path';
import { Task } from '../models/task.interface';

const filePath = path.join(__dirname, '../../tasks.json');

export function readTasks(): Task[] {
  try {
    if (!fs.existsSync(filePath)) return [];

    const data = fs.readFileSync(filePath, 'utf-8');
    const parsed: Task[] = JSON.parse(data);

    return parsed.map(task => ({
      ...task,
      createdAt: new Date(task.createdAt),
    }));
  } catch (error) {
    console.error('Error reading file:', error);
    return [];
  }
}

export function writeTasks(tasks: Task[]): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
  } catch (error) {
    console.error('Error writing file:', error);
  }
}