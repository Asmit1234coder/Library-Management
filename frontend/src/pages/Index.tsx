
import React from 'react'
import { Link } from 'react-router-dom'

export default function Index(){
  return (
    <div className="container">
      <div style={{padding:40, textAlign:'center'}} className="card">
        <h1 style={{fontSize:32, marginBottom:8}}>Library Management System</h1>
        <p style={{color:'#6b7280'}}>A simple demo project. Click below to open the dashboard.</p>
        <div style={{marginTop:16}}><Link to='/library' className="button">Get Started</Link></div>
      </div>
    </div>
  )
}
