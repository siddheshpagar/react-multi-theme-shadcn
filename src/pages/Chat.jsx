import { useState } from "react";
import UserList from "../components/UserList";
import ChatWindow from "../components/ChatWindow";

export default function Chat({ user }) {
  const [contactMobile, setContactMobile] = useState(null);

  return (
    <div className="flex h-screen">
      <div className="w-1/3 border-r p-4">
        <UserList onSelect={setContactMobile} currentUser={user} />
      </div>
      <div className="flex-1 p-4">
        {contactMobile ? (
          <ChatWindow user={user} contactMobile={contactMobile} />
        ) : (
          <div className="text-gray-400 text-center mt-20">Select a user to start chatting</div>
        )}
      </div>
    </div>
  );
}