import About from "./components/About"
import Experience from "./components/Experience"
import Header from "./components/Header"
import Home from "./components/Home"
import Lab from "./components/Lab"
import Footer from "./components/Footer"

function App() {

    return (
        <div className="min-h-screen bg-[#110720] text-white">
            <Header />
            <Home />
            <Experience />
            <About />
            <Lab />
            <Footer />
        </div>
    )
}

export default App
