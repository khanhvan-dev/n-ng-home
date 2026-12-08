import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/components/auth/auth-page";

export const Route = createFileRoute("/dang-ky")({
  head: () => ({
    meta: [
      { title: "Tạo tài khoản — An Cư Đà Nẵng" },
      { name: "description", content: "Tạo tài khoản An Cư để bắt đầu khám phá nhà bán và nơi thuê tại Đà Nẵng." },
      { property: "og:title", content: "Tạo tài khoản — An Cư Đà Nẵng" },
      { property: "og:description", content: "Bắt đầu hành trình khám phá không gian sống tại Đà Nẵng cùng An Cư." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  return <AuthPage mode="register" />;
}