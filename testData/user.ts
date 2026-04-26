// The shape of a test user. Every user we define must match this contract.
export interface User {
  username: string;
  password: string;
  description: string;
}
