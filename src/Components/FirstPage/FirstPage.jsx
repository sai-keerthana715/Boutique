import React from 'react'
import './FirstPage.css'


const FirstPage = () => {
  return (
    <header className="header">
        <a href="/" className="logo"> Logo</a>
        <nav className="navbar">
            <a href="/">Login</a>
            <a href="/">shop</a>
            <a href="/">cart</a>
            <a href="/">account</a>
        </nav>
    </header>
  )
}

export default FirstPage
