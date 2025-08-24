import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import P2Repeater from './Pages/P2Repeater'
import Page1 from './Pages/Page1'
import Page2 from './Pages/Page2'
import Page3 from './Pages/Page3'
import Page4 from './Pages/Page4'
import Page5 from './Pages/Page5'
import Page6 from './Pages/Page6'

function App() {

  return (
    <>
     <div id="main">
       <Header />
        <Page1 />
        <Page2 />
        <Page3 />
        <Page4 />
        <P2Repeater />
        <Page5 />
        <Page6 />
        <Footer/>
     </div>
    </>
  )
}

export default App
