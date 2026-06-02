import { Link, useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();

  function handleEntrar(e) {
    e.preventDefault();
    navigate("/produtos");
  }

  return (
    <div className="page">
      <div className="login-container">
        <div className="left-panel">
          <h1 className="logo fade-down">
            Market<span>Mind</span>
          </h1>

          <div className="hero-text fade-up">
            <h2>
              Negócios mais estratégicos.
              <br />
              <span>Reposicionamento que gera vantagem.</span>
            </h2>
          </div>

          <div className="highlight-box fade-up delay-2">
            <h3>
              Seu negócio não precisa de mais dados.
              <br />
              <span>Precisa de direção.</span>
            </h3>
          </div>

          <div className="stats fade-up delay-3">
            <div>
              <h3>+1.200</h3>
              <p>Análises</p>
            </div>
            <div>
              <h3>98%</h3>
              <p>Precisão</p>
            </div>
            <div>
              <h3>+37%</h3>
              <p>Crescimento</p>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="form-card zoom-in">
            <h2>Bem-vindo!</h2>
            <p>Acesse sua análise estratégica.</p>

            <div className="input-group">
              <span className="input-icon">✉</span>
              <input type="email" placeholder="Seu email..." />
            </div>

            <div className="input-group password-group">
              <span className="input-icon">🔒</span>
              <input type="password" placeholder="Sua senha..." />
              <a href="#" className="forgot-link">
                Esqueceu?
              </a>
            </div>

            <button className="login-btn" onClick={handleEntrar}>
              Entrar
            </button>

            <div className="divider">
              <span>ou</span>
            </div>

            <button className="google-btn">
              <span className="google-icon">G</span>
              Google
            </button>

            <div className="signup-text">
              <p>Ainda não tem conta?</p>
              <Link to="/cadastro">Criar conta →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}