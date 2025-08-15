import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../App/store";
import { login } from "../App/mockApi";
import Modal from "../components/Modal";
import Alert from "../components/Alert";

export default function Login() {
  const { dispatch } = useContext(StoreContext);
  const [userId, setUserId] = useState("");
  const [groupId, setGroupId] = useState("");
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const user = await login(userId.trim(), groupId.trim());
      dispatch({ type: "LOGIN_SUCCESS", payload: user });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Banking Portal Login</h2>
        {error && <Alert type="danger" message={error} onClose={() => setError("")} />}
        <input placeholder="User ID or Email" value={userId} onChange={e => setUserId(e.target.value)} />
        <input placeholder="Group ID" value={groupId} onChange={e => setGroupId(e.target.value)} />
        <button type="submit">Login</button>
        <button type="button" onClick={() => setShowHelp(true)}>Need Help?</button>
      </form>
      <Modal open={showHelp} onClose={() => setShowHelp(false)}>
        <p>Demo credentials are seeded in the application.</p>
      </Modal>
    </div>
  );
}
