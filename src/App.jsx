import { useAuth } from "./context/AuthContext";
import LoginForm from "./components/LoginForm";
import Exam from "./components/Exam";

function App() {
  const { role } = useAuth();

  return (
    <div className="app">
      <h1>📝 Online Exam System</h1>
      {!role ? <LoginForm /> : <Exam />}
    </div>
  );
}

export default App;
