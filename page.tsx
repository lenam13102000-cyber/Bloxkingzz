 "use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function auth(mode: "signup" | "login") {
    setBusy(true); setMessage("");
    try {
      const result = mode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      setMessage(mode === "signup"
        ? "Đã gửi yêu cầu đăng ký. Kiểm tra email để xác nhận nếu dự án bật xác minh email."
        : "Đăng nhập thành công.");
    } catch (e: any) { setMessage(e.message || "Có lỗi xảy ra."); }
    finally { setBusy(false); }
  }

  async function signOut() {
    await supabase.auth.signOut();
    setMessage("Đã đăng xuất.");
  }

  return <main className="shell">
    <nav><div className="brand">BLOX <span>KING</span></div><a href="#dich-vu">Dịch vụ</a><a href="#tai-khoan">Tài khoản</a></nav>
    <section className="hero">
      <div className="eyebrow">GAME SERVICES • DIGITAL STORE</div>
      <h1>Chào mừng đến<br/><span>BLOX KING</span></h1>
      <p>Nơi xem dịch vụ game, theo dõi yêu cầu và quản lý đơn hàng của bạn.</p>
      <a className="primary" href="#dich-vu">Khám phá dịch vụ</a>
    </section>
    <section id="dich-vu" className="section">
      <div className="eyebrow">DANH MỤC</div><h2>Dịch vụ của shop</h2>
      <div className="cards">
        <article className="card"><div className="symbol">◆</div><h3>Nạp Robux</h3><p>Gửi yêu cầu tư vấn/nạp qua phương thức thanh toán được shop công bố.</p><small>Chưa kết nối thanh toán tự động</small></article>
        <article className="card"><div className="symbol">⚡</div><h3>Dịch vụ hỗ trợ game</h3><p>Đăng ký yêu cầu dịch vụ hợp lệ, không yêu cầu khách cung cấp mật khẩu tài khoản.</p><small>Xác nhận thủ công</small></article>
      </div>
    </section>
    <section id="tai-khoan" className="section auth">
      <div><div className="eyebrow">MEMBER AREA</div><h2>Tài khoản của bạn</h2><p>Tạo tài khoản để sử dụng các tính năng thành viên.</p></div>
      <div className="panel">
        <label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ban@example.com"/>
        <label>Mật khẩu</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Ít nhất 8 ký tự"/>
        <div className="actions"><button disabled={busy || !email || password.length < 8} onClick={()=>auth("signup")}>Đăng ký</button><button className="secondary" disabled={busy || !email || password.length < 8} onClick={()=>auth("login")}>Đăng nhập</button></div>
        <button className="linkbtn" onClick={signOut}>Đăng xuất</button>
        {message && <p className="notice">{message}</p>}
      </div>
    </section>
    <footer>© {new Date().getFullYear()} BLOX KING · Website starter</footer>
  </main>;
}
