import { useEffect, useState } from "react";
import Logo from "./assets/WhatsApp Image 2026-03-29 at 09.30.25.jpeg";
import "./App.css";

export default function Portfolio() {
  const [projetos, setProjetos] = useState([]);

  useEffect(() => {
    const lista = [
      {
        nome: "Sistema de Triagem Inteligente",
        descricao: "Aplicação que auxilia na classificação de risco de pacientes.",
        link: "#"
      },
      {
        nome: "Prontuário Eletrônico",
        descricao: "Sistema para registro clínico digital.",
        link: "#"
      },
      {
        nome: "Monitoramento de Pacientes",
        descricao: "Acompanhamento de sinais vitais em tempo real.",
        link: "#"
      }
    ];

    setProjetos(lista);
  }, []);

  return (
    <div>
      <header>
        <nav className="container">
          <h1>Enf. Tech</h1>
          <ul>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </header>

      <section className="hero container">
        <img src={Logo} alt="Foto" className="foto" />
        <h2>Enfermeira & Desenvolvedora</h2>
        <p>Unindo cuidado com tecnologia para transformar a saúde.</p>
      </section>

      <section id="sobre" className="container">
        <h2>Sobre Mim</h2>
        <p>
          Sou enfermeira e desenvolvedora, criando soluções digitais para melhorar processos hospitalares.
        </p>
      </section>

      <section id="projetos" className="container">
        <h2>Meus Projetos</h2>
        <div className="grid">
          {projetos.map((p, i) => (
            <div key={i} className="card">
              <h3>{p.nome}</h3>
              <p>{p.descricao}</p>
              <a href={p.link}>Ver Projeto</a>
            </div>
          ))}
        </div>
      </section>

      <footer id="contato">
        <p>© 2026 - Analice da Silva Carvalho Cruz </p>
      </footer>
    </div>
  );
}

