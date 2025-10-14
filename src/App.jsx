import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'
import Books from './views/Books'
import BookDetails from './components/BookDetails'
import Home from './views/Home'
//import { Route, Routes } from 'react-router-dom'
import { library } from '@fortawesome/fontawesome-svg-core';
import { faCoffee, faUser } from '@fortawesome/free-solid-svg-icons';
import Landing from './components/Landing'
import CheckoutSummary from './components/CheckoutSummary'
import { Navigate, Route, Routes } from 'react-router-dom'; // Añade Navigate
library.add(faCoffee, faUser);


function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <Header />
      <section>
        <div className="container main-container">
          <div className="row">
            <div className="col-12">
              <Routes>
                <Route path="/"  element={<Landing />}/>
                <Route path="/home"  element={<Home />}/>
                <Route path="/books"  element={<Books />}/>
                <Route path="/books/:bookId" element={<BookDetails />} />
                <Route path="/profile"  element={<Profile/>}/>
                <Route path="/login"  element={<Login/>}/>
                <Route path="/checkout"  element={<CheckoutSummary/>}/>
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </div>
        </div>       
      </section>      
      <Footer />
    </>
  )
}

export default App
