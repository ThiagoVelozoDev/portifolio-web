import './home.css';
import { Header } from '../../components/Header';
import profile from '../../assets/img/profile.png';
import { FaChartLine, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiPostgresql,
  SiOracle,
  SiNodedotjs,
  SiDocker,
  SiAmazonwebservices
} from 'react-icons/si';
import { Divider } from '../../components/Divider';


export function Home() {
  const skills = [
    { icon: <SiJavascript />, name: 'JavaScript' },
    { icon: <SiTypescript />, name: 'TypeScript' },
    { icon: <SiReact />, name: 'React' },
    { icon: <SiNodedotjs />, name: 'Node.js' },
    { icon: <SiPostgresql />, name: 'PostgreSQL' },
    { icon: <SiOracle />, name: 'Oracle' },
    { icon: <SiDocker />, name: 'Docker' },
    { icon: <SiAmazonwebservices />, name: 'AWS' },
    { icon: <FaChartLine />, name: 'Power BI' }
  ];

  const projects = [
    {
      title: 'Automação de atendimento omnichannel',
      description: 'Fluxos com regras de negócio e integrações que reduziram tempo operacional e aumentaram taxa de resposta em canais digitais.',
      tags: ['Node.js', 'APIs', 'Automação']
    },
    {
      title: 'Dashboard executivo de performance',
      description: 'Painel para diretoria com indicadores financeiros e operacionais, acelerando tomada de decisão e visão de gargalos.',
      tags: ['Power BI', 'SQL', 'Storytelling de dados']
    },
    {
      title: 'Plataforma web de gestão interna',
      description: 'Aplicação fullstack para controle de processos e produtividade de times, com foco em confiabilidade e escalabilidade.',
      tags: ['React', 'TypeScript', 'PostgreSQL']
    }
  ];

  return (
    <div className='container' id="inicio">
      <Header />
      <div className='main'>
        <div className='section-hero'>
          <div className="hero-badge">Senior Fullstack Engineer | Especialista em Automação</div>
          <img className='profile-img' src={profile} alt="Foto de Thiago Velozo" />
          <h1 className='hero-title'>Transformo desafios de negócio em <span>produtos digitais de alto impacto</span></h1>
          <div className='hero-text-container'>
            <p className='hero-text'>
              Atuo como parceiro técnico de empresas que precisam escalar operações, automatizar processos e elevar resultados.
              Uno engenharia de software, dados e visão estratégica para entregar soluções robustas, modernas e orientadas a performance.
            </p>
          </div>
          <div className="hero-cta">
            <a className="cta-primary" href="#contato">Falar sobre projeto</a>
            <a className="cta-secondary" href="#projetos">Ver cases</a>
          </div>
          <div className="hero-metrics">
            <div className="metric-item"><strong>+8 anos</strong><span>em tecnologia</span></div>
            <div className="metric-item"><strong>+40 entregas</strong><span>para clientes e times</span></div>
            <div className="metric-item"><strong>Foco em ROI</strong><span>com automação e dados</span></div>
          </div>
        </div>
        <Divider />
        <div className='section-technologies' id="especialidades">
          <div className='technologies-container'>
            <h2 className='technologies-title'>Especialidades Técnicas</h2>
            <p className="section-subtitle">Stack e ferramentas para construir soluções escaláveis, seguras e prontas para crescimento.</p>
            <div className='technologies-list'>
              {skills.map((skill) => (
                <div className='technology-item' key={skill.name}>
                  <div className="technology-icon">{skill.icon}</div>
                  <h3 className='technology-name'>{skill.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Divider />
        <div className='section-projects' id="projetos">
          <div className='projects-container'>
            <h2 className='projects-title'>Projetos com impacto real</h2>
            <p className="section-subtitle">Cases orientados a resultado: eficiência operacional, redução de custo e ganho de produtividade.</p>
            <div className='projects-list'>
              {projects.map((project) => (
                <article className='project-item' key={project.title}>
                  <h3 className='project-name'>{project.title}</h3>
                  <p className='project-description'>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <Divider />
        <div className='section-contact' id="contato">
          <div className='contact-container'></div>
          <h2 className='contact-title'>Vamos construir seu próximo projeto?</h2>
          <p className='contact-text'>
            Se você busca um profissional experiente para desenvolver produtos digitais, automações e soluções orientadas a dados,
            estou pronto para contribuir no seu negócio.
          </p>
          <div className='contact-links'>
            <div className='contact-links-container'>
              <a className="contact-link" href="https://www.linkedin.com/in/thiagovelozo/" target="_blank" rel="noopener noreferrer" aria-label="Abrir LinkedIn">
                <FaLinkedin />
                LinkedIn
              </a>
              <a className="contact-link" href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" aria-label="Abrir WhatsApp">
                <FaWhatsapp />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <Divider />
        <div className='section-footer'>
          <p className='footer-text'>Thiago Velozo | Engenharia de Software, Dados e Automação</p>
        </div>
      </div>
    </div>
  );
}