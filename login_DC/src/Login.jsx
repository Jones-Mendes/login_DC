import { useState } from 'react';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro('');

    // Validação simples
    if (!email || !senha) {
      setErro('Por favor, preencha todos os campos');
      return;
    }

    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    // Aqui você pode adicionar a lógica de autenticação
    console.log('Login:', { email, senha });
    alert('Login realizado com sucesso!');
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu email"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha"
              autoComplete="current-password"
            />
          </div>

          {erro && <div className="erro-mensagem">{erro}</div>}

          <button type="submit" className="btn-login">
            Entrar
          </button>

          <div className="links">
            <a href="#" onClick={(e) => e.preventDefault()}>Esqueceu a senha?</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Criar conta</a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
