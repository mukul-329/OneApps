export const demoUsers = [
  {
    id: "admin-demo-user",
    name: "Mukul",
    email: "mukul@example.com",
    password: "Password@123",
    role: "ADMIN" as const
  },
  {
    id: "user-demo-user",
    name: "Guest User",
    email: "user@example.com",
    password: "Password@123",
    role: "USER" as const
  }
];

export function getSafeDemoUsers() {
  return demoUsers.map(({ password, ...user }) => user);
}
