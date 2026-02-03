import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/todo.page';

test.describe('Todo List Automation', () => {

  test('TC01: Add new todo (Positive)', async ({ page }) => {
    const todo = new TodoPage(page);

    await todo.goto();
    await todo.addTodo('Buy milk');

    await expect(todo.incompleteTasks).toHaveCount(1);
    await expect(todo.incompleteTasks.first()).toContainText('Buy milk');
  });

  test('TC02: Add empty todo (Negative)', async ({ page }) => {
    const todo = new TodoPage(page);

    await todo.goto();
    await todo.addTodo('');

    await expect(todo.incompleteTasks).toHaveCount(0);
  });

  test('TC03: Mark todo as completed', async ({ page }) => {
    const todo = new TodoPage(page);

    await todo.goto();
    await todo.addTodo('Read book');
    await todo.markTodoCompleted(0);

    await expect(todo.completedTasks).toHaveCount(1);
    await expect(todo.completedTasks.first()).toContainText('Read book');
  });

  test('TC04: Delete todo', async ({ page }) => {
    const todo = new TodoPage(page);

    await todo.goto();
    await todo.addTodo('Do homework');
    await todo.deleteIncompleteTodo(0);

    await expect(todo.incompleteTasks).toHaveCount(0);
  });
});