import AuthForm from "../components/AuthForm";
export default function Register({ onAuth }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div>
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <AuthForm type="register" onSuccess={onAuth} />
      </div>
    </div>
  );
}