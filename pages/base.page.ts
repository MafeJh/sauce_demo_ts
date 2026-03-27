import { Locator, Page } from "@playwright/test";

export type RoleType = "button" | "link" | "textbox" | "checkbox" | "radio" | "combobox" | "listbox" | "menuitem" | "option" | "tab" | "treeitem";


export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    // Initialize any common properties or methods for all pages here
    this.page = page;
  }

  // Example of a common method that can be used across all pages
  protected async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  protected getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  protected getByRole(role: RoleType, options?: { name?: string }): Locator {
    return this.page.getByRole(role, options);
  }
}