import { useState } from "react"

function App() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  function handleLogin() {
    alert(`Logging in with ${email}`)
  }

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", padding: "2rem" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>SafeGuard</h1>
      
      <input 
      type="text-box"
      placeholder="Name"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", width: "100%", padding: "10px", marginBottom: "1rem" }}
      />
      
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", width: "100%", padding: "10px", marginBottom: "1rem" }}
      />
      
      <button
        onClick={handleLogin}
        style={{ width: "100%", padding: "10px", cursor: "pointer" }}
      >
        Login
      </button>
    </div>
  )
}

export default App