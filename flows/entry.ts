import {Page} from '@playwright/test';
import { LoginFlow } from '../brands/rebel/flows/login.flow';  


//Entry point of DSL
export function user(page: Page, brand: string): LoginFlow {


if (brand === "rebel") {
    return new LoginFlow(page);
  }

  throw new Error("Unsupported brand");

}