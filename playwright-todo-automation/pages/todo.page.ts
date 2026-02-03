import { Page, Locator } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newTaskInput: Locator;
  readonly addButton: Locator;
  readonly incompleteTasks: Locator;
  readonly completedTasks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTaskInput = page.locator('#new-task');
    this.addButton = page.locator('button:has-text("Add")');
    this.incompleteTasks = page.locator('#incomplete-tasks li');
    this.completedTasks = page.locator('#completed-tasks li');
  }

  async goto() {
    await this.page.goto(
      'https://abhigyank.github.io/To-Do-List/#add-item',
      { waitUntil: 'domcontentloaded' }
    );
    await this.newTaskInput.waitFor({ state: 'visible' });
  }

  async addTodo(task: string) {
    await this.newTaskInput.fill(task);
    await this.addButton.click();
  }

  async markTodoCompleted(index: number) {
    const todo = this.incompleteTasks.nth(index);
    await todo.waitFor();
    await todo.locator('input[type="checkbox"]').click();
  }

  async deleteIncompleteTodo(index: number) {
    const todo = this.incompleteTasks.nth(index);
    await todo.waitFor();
    await todo.locator('button.delete').click();
  }
}