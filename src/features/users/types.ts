export type UserStatus = "active" | "invited" | "blocked"

export type User = {
  id: string
  name: string
  email: string
  role: "Admin" | "Member" | "Finance" | "Support"
  status: UserStatus
  lastSeen: string
  createdAt: string
}
