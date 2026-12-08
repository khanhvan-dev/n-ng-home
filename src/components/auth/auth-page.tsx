import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, House } from "lucide-react";
import { Button } from "@/components/ui/button";
import authImage from "@/assets/lifestyle-beach-home.jpg";

type AuthMode = "login" | "register";

export function AuthPage({ mode }: { mode: AuthMode }) {
  const isRegister = mode === "register";
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [passwordMismatch, setPasswordMismatch] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (isRegister && password !== confirmPassword) {
      setPasswordMismatch(true);
      setNotice("Mật khẩu xác nhận chưa trùng khớp.");
      return;
    }

    setPasswordMismatch(false);
    setNotice("Giao diện đã sẵn sàng. Tài khoản sẽ được kết nối sau khi hoàn tất cài đặt.");
  }

  const otherModePath = isRegister ? "/dang-nhap" : "/dang-ky";

  return (
    <main className="auth-page">
      <section className="auth-story" aria-label="An Cư Đà Nẵng">
        <img className="auth-story__image" src={authImage} alt="Ban công căn hộ nhìn ra biển Mỹ Khê" />
        <div className="auth-story__shade" />
        <Link className="brand" to="/" aria-label="An Cư, về trang chủ">
          <span className="brand__mark"><House size={20} strokeWidth={1.6} /></span>
          <span><strong>an cư</strong><small>ĐÀ NẴNG · NHÀ CỦA BẠN</small></span>
        </Link>
        <div className="auth-story__copy">
          <span className="eyebrow">ĐÀ NẴNG · NƠI CHỐN THUỘC VỀ</span>
          <h1>Chạm gần hơn<br />đến <em>tổ ấm.</em></h1>
          <p>Một khởi đầu nhỏ cho hành trình tìm nơi phù hợp với cuộc sống bạn mong muốn.</p>
        </div>
        <div className="auth-story__foot"><span>16°04′B · 108°13′Đ</span><span>ĐÀ NẴNG, VIỆT NAM</span></div>
      </section>

      <section className="auth-panel" aria-labelledby="auth-title">
        <div className="auth-panel__top">
          <Link to="/"><ArrowLeft /> Về trang chủ</Link>
          <p>{isRegister ? "Đã có tài khoản?" : "Bạn mới tại An Cư?"} <Link to={otherModePath}>{isRegister ? "Đăng nhập" : "Đăng ký"}</Link></p>
        </div>

        <div className="auth-form-wrap">
          <span className="eyebrow">{isRegister ? "BẮT ĐẦU HÀNH TRÌNH" : "CHÀO MỪNG BẠN TRỞ LẠI"}</span>
          <h2 id="auth-title">{isRegister ? "Tạo tài khoản" : "Đăng nhập"}</h2>
          <p>{isRegister ? "Tạo tài khoản An Cư để bắt đầu khám phá nơi chốn phù hợp." : "Đăng nhập để tiếp tục hành trình tìm nơi phù hợp tại Đà Nẵng."}</p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate={false}>
            <label className="auth-field">
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" placeholder="ten@email.com" required maxLength={255} />
            </label>
            <label className="auth-field">
              <span>Mật khẩu</span>
              <div className="auth-password">
                <input name="password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} placeholder="Tối thiểu 8 ký tự" required minLength={8} maxLength={128} />
                <Button type="button" variant="ghost" size="icon" aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"} aria-pressed={showPassword} onClick={() => setShowPassword((value) => !value)}>
                  {showPassword ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </label>
            {isRegister && (
              <label className="auth-field">
                <span>Nhập lại mật khẩu</span>
                <input name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Nhập lại mật khẩu" required minLength={8} maxLength={128} aria-invalid={passwordMismatch} />
              </label>
            )}
            <Button type="submit" className="button-pill auth-submit">{isRegister ? "Tạo tài khoản" : "Đăng nhập"}</Button>
            <p className="auth-form__note" role="status" aria-live="polite">{notice}</p>
          </form>

          <p className="auth-form__switch">{isRegister ? "Đã có tài khoản?" : "Chưa có tài khoản?"} <Link to={otherModePath}>{isRegister ? "Đăng nhập" : "Đăng ký ngay"}</Link></p>
        </div>

        <p className="auth-panel__foot">© 2026 AN CƯ ĐÀ NẴNG · TÌM NƠI CHỐN THUỘC VỀ</p>
      </section>
    </main>
  );
}