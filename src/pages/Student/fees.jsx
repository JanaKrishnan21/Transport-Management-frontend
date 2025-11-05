import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import { getUser } from "../../utils/auth";

export default function Fees() {
  const [fee, setFee] = useState(null);
  const user = getUser();

  useEffect(() => {
    api.get(`/students/${user.id}/fee`)
      .then(res => setFee(res.data))
      .catch(() => alert("Failed to fetch fee details"));
  }, [user.id]);

  return (
    <div className="page-container">
      <h2>Transport Fee</h2>
      {fee ? (
        <p>
          Amount: ₹{fee.amount} <br />
          Status: {fee.status}
        </p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
