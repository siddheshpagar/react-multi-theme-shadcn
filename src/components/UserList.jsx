import { useState } from "react";
import api from "../api/axios";

export default function UserList({ onSelect, currentUser }) {
  const [mobile, setMobile] = useState("");
  const [user, setUser] = useState(null);

  const searchUser = async () => {
    if (!mobile) return;
    try {
      const res = await api.get(`/auth/find?mobile=${mobile}`);
      setUser(res.data);
    } catch {
      setUser(null);
      alert("User not found");
    }
  };

  return (
    <div className="p-2">
      <div className="flex mb-2">
        <input
          value={mobile}
          onChange={e => setMobile(e.target.value)}
          placeholder="Enter mobile to chat"
          className="input input-bordered w-full"
        />
        <button onClick={searchUser} className="btn btn-secondary ml-2">Search</button>
      </div>
      {user && user.mobile !== currentUser.mobile && (
        <div className="p-2 border rounded cursor-pointer hover:bg-gray-100" onClick={() => onSelect(user.mobile)}>
          {user.name} ({user.mobile})
        </div>
      )}
    </div>
  );
}