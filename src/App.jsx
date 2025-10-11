
import './App.css'
import RestrictedRoute from './components/RestrictedRoute'
import { Suspense, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import AppBar from './components/AppBar/AppBar'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegistrationPage from './pages/RegistrationPage'
import { LuLoader } from 'react-icons/lu'
import LoginForm from './components/LoginForm/LoginForm'
import PrivateRoute from './components/PrivateRoute'
import ContactsList from './components/ContactList/ContactsList'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { refreshUser } from './redux/auth/operations'
import RegisterForm from './components/RegisterForm/RegisterForm'

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);
  return (
    <BrowserRouter>
      <Suspense fallback={<LuLoader className="loader" />}>
        <Toaster position="top-right" reverseOrder={false} />
        <div className="App">
          <AppBar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/contacts" element={<PrivateRoute><ContactsList /></PrivateRoute>} />
            <Route path="/contacts" element={<RestrictedRoute redirectTo="/login" component={<LoginPage />} />} />
            <Route
              path="/register"
              element={
                <RestrictedRoute
                  redirectTo="/contacts"
                  component={<RegisterForm />}
                />
              }
            />
          </Routes>
        </div>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
