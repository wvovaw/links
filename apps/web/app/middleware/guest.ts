import { SessionModel } from "~entities/session";

export default defineNuxtRouteMiddleware(() => {
  const sessionStore = SessionModel.useSessionStore();
  const localePath = useLocalePath();

  if (sessionStore.isLogedIn) return navigateTo(localePath("dashboard"));
});
