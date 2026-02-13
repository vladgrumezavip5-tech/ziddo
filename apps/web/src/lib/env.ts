export const env = {
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET ?? "change_me_access",
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? "change_me_refresh"
};
