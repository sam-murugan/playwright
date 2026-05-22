import { test } from '@playwright/test';

export function defineTest(meta: any, fn: any) {

  test(meta.id, async ({ page }) => {

    console.log(`Running Test: ${meta.id}`);

    await fn(page, meta);

  });

}