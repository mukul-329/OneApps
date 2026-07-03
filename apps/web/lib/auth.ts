export type SessionUser = {
  name: string;
  email: string;
  role: "USER" | "ADMIN";
};

export type AppSession = {
  user: SessionUser;
};

export async function getAppSession(): Promise<AppSession | null> {
  return {
    user: {
      name: "Mukul",
      email: "mukul@example.com",
      role: "ADMIN"
    }
  };
}
