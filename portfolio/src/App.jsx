import About from "./assets/Components/About"
import Header from "./assets/Components/Header"
import '@fontsource-variable/onest';
import Proyects from "./assets/Components/Proyects";
import Footer from "./assets/Components/Footer";

function App() {
  return (
    <>
    <div className=" z-10 top-0 h-full w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
      <div className="flex flex-col items-center">
        <Header />
        <About />
        <Proyects />
        <Footer />
      </div>
    </div>
    </>
  )
}

export default App