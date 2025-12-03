import AuthForm from "../components/AuthForm";
export default function Login({ onAuth }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div>
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <AuthForm type="login" onSuccess={onAuth} />
      </div>
    </div>
  );
}