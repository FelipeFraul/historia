import LoginPage from "@/components/LoginPage";

export default function Login() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return <LoginPage onLogin={handleLogin} />;
}
