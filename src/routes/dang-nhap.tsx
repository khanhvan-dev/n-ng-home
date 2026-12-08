import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/components/auth/auth-page";

export const Route = createFileRoute("/dang-nhap")({
  head: () => ({
    meta: [
      { title: "Đăng nhập — An Cư Đà Nẵng" },
      { name: "description", content: "Đăng nhập An Cư để tiếp tục tìm kiếm không gian sống phù hợp tại Đà Nẵng." },
      { property: "og:title", content: "Đăng nhập — An Cư Đà Nẵng" },
      { property: "og:description", content: "Trở lại hành trình tìm nơi chốn thuộc về cùng An Cư Đà Nẵng." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return <AuthPage mode="login" />;
}