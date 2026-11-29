import {type Locator, type Page } from '@playwright/test';
import {NAVIGATION} from '../utils/test-data';

export class InventoryPage {
  readonly page: Page;
  readonly shoppingCartLink: Locator;
  readonly inventoryList: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.inventoryList = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
  }

  async visit(): Promise<void> {
    await this.page.goto(NAVIGATION.inventory);
  }
}
