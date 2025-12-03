import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import api from "../api/axios";

const registerSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Invalid email"),
  mobile: z.string().min(10, "Mobile required"),
  password: z.string().min(6, "Password min 6 chars"),
});

const loginSchema = z.object({
  mobile: z.string().min(10, "Mobile required"),
  password: z.string().min(6, "Password min 6 chars"),
});

export default function AuthForm({ type = "register", onSuccess }) {
  const schema = type === "register" ? registerSchema : loginSchema;
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const endpoint = type === "register" ? "/auth/signup" : "/auth/login";
      const res = await api.post(endpoint, data);
      onSuccess(res.data.user || res.data);
    } catch (err) {
        console.log(err);
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-sm mx-auto">
      {type === "register" && (
        <>
          <input {...register("name")} placeholder="Name" className="input input-bordered w-full" />
          {errors.name && <div className="text-red-500">{errors.name.message}</div>}
          <input {...register("email")} placeholder="Email" className="input input-bordered w-full" />
          {errors.email && <div className="text-red-500">{errors.email.message}</div>}
        </>
      )}
      <input {...register("mobile")} placeholder="Mobile" className="input input-bordered w-full" />
      {errors.mobile && <div className="text-red-500">{errors.mobile.message}</div>}
      <input {...register("password")} type="password" placeholder="Password" className="input input-bordered w-full" />
      {errors.password && <div className="text-red-500">{errors.password.message}</div>}
      <button type="submit" className="btn btn-primary w-full">
        {type === "register" ? "Register" : "Login"}
      </button>
    </form>
  );
}