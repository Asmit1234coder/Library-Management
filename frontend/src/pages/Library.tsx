
import React, { useEffect, useState } from 'react'
import api from '../services/api'

type Book = {
  id: number
  title: string
  author: string
  status: string
}

export default function Library(){
  const [books, setBooks] = useState<Book[]>([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')

  useEffect(()=>{ fetchBooks() }, [])

  async function fetchBooks(){
    try {
      const res = await api.get('/books')
      setBooks(res.data)
    } catch (e) { console.error(e) }
  }

  async function addBook(e: React.FormEvent){
    e.preventDefault()
    if (!title || !author) return alert('Enter title and author')
    try {
      await api.post('/books', { title, author })
      setTitle(''); setAuthor('')
      fetchBooks()
    } catch(err){ console.error(err) }
  }

  async function borrowBook(id:number){
    try {
      await api.put(`/books/${id}/borrow`)
      fetchBooks()
    } catch(e){ console.error(e) }
  }

  async function returnBook(id:number){
    try {
      await api.put(`/books/${id}/return`)
      fetchBooks()
    } catch(e){ console.error(e) }
  }

  return (
    <div className="container">
      <h2 style={{marginBottom:8}}>Library Dashboard</h2>
      <div className="grid">
        <div>
          {books.map(b => (
            <div className="card" key={b.id}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div>
                  <div style={{fontWeight:600}}>{b.title}</div>
                  <div style={{color:'#6b7280'}}>{b.author}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{marginBottom:6}}>{b.status}</div>
                  {b.status === 'Available' ?
                    <button className="button" onClick={()=>borrowBook(b.id)}>Borrow</button> :
                    <button className="button" onClick={()=>returnBook(b.id)}>Return</button>
                  }
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside>
          <div className="card">
            <h3 style={{marginTop:0}}>Add Book</h3>
            <form onSubmit={addBook}>
              <div style={{marginBottom:8}}>
                <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
              </div>
              <div style={{marginBottom:8}}>
                <input className="input" placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} />
              </div>
              <div>
                <button className="button" type="submit">Add Book</button>
              </div>
            </form>
          </div>
        </aside>
      </div>
    </div>
  )
}
