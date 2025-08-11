import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import ContributionForm from "../components/ContributionForm";
import Leaderboard from "../components/Leaderboard";

export default function Dashboard() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);

  const addContribution = (data) => {
    setRows((prev) => [data, ...prev]);
  };

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-12 col-lg-5">
          <ContributionForm
            user={user}
            onSubmitContribution={addContribution}
          />
        </div>
        <div className="col-12 col-lg-7">
          <Leaderboard rows={rows} />
        </div>
      </div>
    </div>
  );
}
