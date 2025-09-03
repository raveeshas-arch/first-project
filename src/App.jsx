import React from 'react'
import Navbar from './Components/Navbar'
import './App.css'
import { Header } from './Components/Header'
import { Body } from './Components/Body'
import Group29 from './Components/Group29'
import Group32 from './Components/Group32'
import Group37 from './Components/Group37'
import Group41 from './Components/Group41'
import Group43 from './Components/Group43'
import { Footer } from './Components/Footer'
import { Contact } from './Components/Contact'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Header/>
      <Body/>
      <Group29/>
      <Group32/>
      <Group37/>
      <Group41/>
      <Group43/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App