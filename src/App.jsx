import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import DefaultLayout from './layouts/DefaultLayout'
import HomePage from './pages/HomePage'
import BooksPage from './pages/BooksPage'
import SingleBookPage from './pages/SingleBookPage'
import ContactsPage from './pages/ContactsPage'
import NotFound from './components/NotFound'
import Login from './pages/Login'
import Register from './pages/Register'
// Admin components
import AdminLayout from './layouts/AdminLayout'
import DashboardPage from './pages/admin/DashboardPage'
import CreateBookPage from './pages/admin/CreateBookPage'

function App() {
  const [books, setBooks] = useState([])


  console.log(import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT);
  

  useEffect(() => {
    fetch(import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT)
      .then(res => res.json())
      .then(data => setBooks(data))
  }, [])

  return (
    <>

      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<DefaultLayout />}>
              {/* All routes here */}
              <Route path='/' element={<HomePage />} />
              <Route path='/books' element={<BooksPage />} />
              <Route path='/books/:id' element={<SingleBookPage />} />
              <Route path='/contacts' element={<ContactsPage />} />

              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />

              <Route path='*' element={<NotFound books={books} />} />

            </Route>


            <Route element={<AdminLayout />}>

              {/* Admin routes here */}
              <Route path='/admin' element={<DashboardPage />} />
              <Route path='/admin/books/create' element={<CreateBookPage />} />


            </Route>



          </Routes>
        </BrowserRouter>
      </AuthProvider>

    </>
  )
}

export default App
