// Componentes
import Navbar from '../../Componentes/Navbar/Navbar'
import Footer from '../../Componentes/Footer/Footer'
// style
import './Home.css'

function Home() {


  return (
    <>
      <Navbar />
      <div className='container'>
        <div className='banner'>
          <div className='intro'>
            <div className='title'>
              <h1>Olá, eu sou o</h1>
              <span>Wellingto Lima</span>
              <p>Desenvolvedor Front-End | Next.js | React.js | Node.js</p>
            </div>
            <div className='actions'>
              <a href="#">Download CV</a>
              <a href="#">Entrar em contato</a>
            </div>
          </div>
          <div className='profile'>
            <a href="#">
              <img src="/src/assets/Avatar.jpeg" alt="Minha foto" />
            </a>
          </div>
        </div>
        <div className='about'>
          <h2>Sobre mim</h2>
          <p>
            Desenvolvedor Front-end especializado em criar experiências digitais rápidas, escaláveis e com foco em performance.
            Tenho sólida experiência em grandes projetos, utilizando tecnologias modernas como React.js, Next.js, TypeScript, Redux, Styled Components, Material UI e Tailwind CSS.
            Sou apaixonado pelo desenvolvimento de componentes reutilizáveis, Design Systems, animações fluidas e por evoluir continuamente a performance e a acessibilidade das aplicações.
          </p>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Home