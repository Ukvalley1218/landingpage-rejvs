import React from 'react'
import Component from './components/Components'
import { Route, Routes } from 'react-router-dom'
// import checkoutPage from './components/checkoutPage'
import './App.css'
import PaymentPolicy from './components/PaymentPolicy'
// import Fixedfooter from './Component/Fixedfooter'
import CheckoutPage from './components/CheckoutJJ'
// import TestIcon from './pages/Test'
// import checkoutPage from './Component/checkout'
import SuccessPage from './components/SuccessPage'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsAndconditions from './components/TermsAndConditions'
import ReturnPolicy from './components/ReturnPolicy'
import ShippingPolicy from './components/ShippingPolicy'
import CookiePolicy from './components/CookiePolicy'
import FixedFooter from './components/Fixedfooter'
import RecentPurchasePopup from "./components/RecentPurchasePopup";
import CenterOfferPopup from "./components/CenterOffPopup";
const App = () => {
  return (
    <>
    <Routes>
      <Route
          path="/books/rejvs"
          element={
          <div className='overflow'>
            <RecentPurchasePopup />
      <CenterOfferPopup />
          <Component />
             <FixedFooter />
             </div>
          }
        />
        
            
      
            <Route path='/books/rejvs/checkout' element={<CheckoutPage/>}/>
            {/* <Route path='/books/rejvs/checkout' element={<checkoutPage/>}/> */}
    <Route path='/success' element={<SuccessPage/>}/>
    <Route path='/books/rejvs/privacy-policy' element={<PrivacyPolicy/>}/>
    <Route path='/books/rejvs/terms' element={<TermsAndconditions/>}/>
    <Route path='/books/rejvs/return-policy' element={<ReturnPolicy/>}/>
    <Route path='/books/rejvs/shipping-policy' element={<ShippingPolicy/>}/>
        <Route path='/books/rejvs/Cookie-policy' element={<CookiePolicy/>}/>
         <Route path='/books/rejvs/payment-policy' element={<PaymentPolicy/>}/>

    </Routes>
      
    </>
  )
}

export default App
