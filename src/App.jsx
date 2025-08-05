import { useState } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import DefaultLayout from './layouts/DefaultLayout'
import HomePage from './pages/HomePage'
import BooksPage from './pages/BooksPage'
import SingleBookPage from './pages/SingleBookPage'
import ContactsPage from './pages/ContactsPage'
import NotFound from './components/NotFound'


function App() {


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

            <Route path='*' element={<NotFound />} />

          </Route>

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
