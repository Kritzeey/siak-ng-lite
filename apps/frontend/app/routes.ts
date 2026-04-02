import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "routes/auth.login.tsx"),
  route("signup", "routes/auth.signup.tsx"),
  route("dashboard/lecturer", "routes/dashboard.lecturer.tsx"),
  route("dashboard/student", "routes/dashboard.student.tsx"),
  route("logout", "routes/logout.tsx"),
] satisfies RouteConfig;
