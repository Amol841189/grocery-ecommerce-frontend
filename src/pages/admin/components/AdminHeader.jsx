import { useEffect, useState } from "react";
import {
  Bell,
  Clock3,
  UserCircle,
} from "lucide-react";

export default function AdminHeader() {
  const [currentDateTime, setCurrentDateTime] = useState(
    new Date()
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentDateTime(new Date());
    }, 60000);

    return () => window.clearInterval(timer);
  }, []);

  const formattedDateTime = currentDateTime.toLocaleString(
    undefined,
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  );

  return (
    <header className="admin-header">

      <div>
        <h1>Admin Panel</h1>

        <p>
          Manage your FreshBasket store
        </p>
      </div>


      <div className="admin-header-actions">

        <div className="admin-date-time">
          <Clock3 size={15} />

          <span>{formattedDateTime}</span>
        </div>

        <button
          type="button"
          className="admin-header-icon"
        >
          <Bell size={19} />
        </button>


        <div className="admin-user">

          <UserCircle size={30} />

          <div>
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>

        </div>

      </div>

    </header>
  );
}