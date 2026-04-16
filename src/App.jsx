import { useEffect, useState } from "react";
import Logo from "./assets/Notes_230905_203554_page-0001.jpg";
import "./App.css";

export default function Portfolio() {
  const [projetos, setProjetos] = useState([]);

  useEffect(() => {
    const lista = [
      {
    nome: "Katu Variedades",
    descricao: "E-commerce para venda de produtos diversos, com foco em usabilidade e design moderno.",
    link: "#"
  },
  {
    nome: "Sistema de Registro Clínico",
    descricao: "Sistema web para registro rápido e organizado de informações clínicas.",
    link: "#"
  },
  {
    nome: "Sistema de Vigilância de Sanitárias",
    descricao: "Aplicação para monitoramento e controle de condições sanitárias em ambientes hospitalares.",
    link: "#"
  },
    ];

    setProjetos(lista);
  }, []);

  return (
    <div>
      <header>
        <nav className="container">
          <h1>Adriano Pereira</h1>
          <ul>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </header>

      <section className="hero container">
        <img src={Logo} alt="Foto" className="foto" />
        <h2>Desevolvedor</h2>
        <p>Unindo cuidado com tecnologia para transformar a saúde.</p>
      </section>

      <section id="sobre" className="container">
        <h2>Sobre Mim</h2>
        <p>
          Sou desenvolvedor , criando soluções digitais para melhorar processos hospitalares.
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
        <p>© 2026 - Adriano Pereira</p>
      </footer>
    </div>
  );
}

