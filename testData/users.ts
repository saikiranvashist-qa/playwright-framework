import type { User } from "./user";

// The standard user. Clean happy-path login.
export const standardUser: User = {
  username: process.env.SAUCEDEMO_USERNAME ?? "standard_user",
  password: process.env.SAUCEDEMO_PASSWORD ?? "secret_sauce",
  description: "Normal user with no quirks. Use for happy-path tests.",
};

// The locked-out user. Login form rejects them.
export const lockedOutUser: User = {
  username: "locked_out_user",
  password: "secret_sauce",
  description: "Account is locked. Used for negative login tests.",
};

// The problem user.
// export const problemUser: User = {
//   username: "problem_user",
//   password: "secret_sauce",
//   description: "Account is problem. User for something I don't know yet",
// };
