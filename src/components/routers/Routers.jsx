import { Navigate, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Products from '../pages/Products'
import ProductDetail from '../pages/ProductDetail'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Account from '../pages/Account'
import OrderConfirmation from '../pages/OrderConfirmation'
import NotFound from '../pages/NotFound'
import AdminLayout from '../admin/AdminLayout'
import Dashboard from '../admin/Dashboard'
import AdminFlours from '../admin/AdminFlours'
import AdminOrders from '../admin/AdminOrders'
import AdminCustomers from '../admin/AdminCustomers'
import AdminMessages from '../admin/AdminMessages'
import AdminDesk from '../admin/AdminDesk'
import { AdminRoute, Protected } from '../guards/Guards'

export default function Routers() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/flours" element={<Products />} />
      <Route path="/products" element={<Navigate to="/flours" replace />} />
      <Route path="/flours/:slug" element={<ProductDetail />} />
      <Route path="/mill" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Protected><Checkout /></Protected>} />
      <Route path="/order/:orderId" element={<Protected><OrderConfirmation /></Protected>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/account" element={<Protected><Account /></Protected>} />
      <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="flours" element={<AdminFlours />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="messages" element={<AdminMessages />} />
        <Route path="desk" element={<AdminDesk />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
