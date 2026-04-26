import { test as baseTest, expect } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";
import { standardUser } from "./testData/users";
import fs from "fs";
import path from "path";

export const test = baseTest.extend<{}, { workerStorageState: string }>({
  // Override the built-in storageState to use the worker's saved photograph.
  storageState: ({ workerStorageState }, use) => use(workerStorageState),

  // Worker-scoped fixture: log in once per worker, save the photograph.
  workerStorageState: [
    async ({ browser }, use, workerInfo) => {
      const id = test.info().parallelIndex;
      const fileName = path.resolve(`playwright/.auth/${workerInfo.project.name}-${id}.json`);

      if (fs.existsSync(fileName)) {
        // Photograph already exists from an earlier run, reuse it.
        await use(fileName);
        return;
      }

      // No photograph yet. Create one.
      fs.mkdirSync(path.dirname(fileName), { recursive: true });

      const page = await browser.newPage({
        storageState: undefined,
        baseURL: workerInfo.project.use.baseURL,
      });
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(standardUser.username, standardUser.password);
      await page.waitForURL(/inventory\.html/);
      await page.context().storageState({ path: fileName });
      await page.close();

      await use(fileName);
    },
    { scope: "worker" },
  ],
});

export { expect };
