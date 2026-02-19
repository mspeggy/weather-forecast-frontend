import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';




function App() {
return (
<>
<Header />
<Routes>
<Route path="/" element={<Home />} />
 <Route path="/about" element={<About />} />
</Routes>
<Footer/>
 </>
  );
}


export default App;