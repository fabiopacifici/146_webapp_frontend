import { useState, useEffect } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import DefaultLayout from './layouts/DefaultLayout'
import HomePage from './pages/HomePage'
import BooksPage from './pages/BooksPage'
import SingleBookPage from './pages/SingleBookPage'
import ContactsPage from './pages/ContactsPage'
import NotFound from './components/NotFound'


function App() {
  const [books, setBooks] = useState([])

  useEffect(() => {
    fetch(import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT)
      .then(res => res.json())
      .then(data => setBooks(data))
  }, [])

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            {/* All routes here */}
            <Route path='/' element={ <HomePage />} />
            <Route path='/books' element={<BooksPage />} />
            <Route path='/books/:id' element={<SingleBookPage />} />
            <Route path='/contacts' element={<ContactsPage />} />

            <Route path='*' element={<NotFound books={books} />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
