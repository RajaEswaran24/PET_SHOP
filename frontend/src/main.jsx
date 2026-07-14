import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const API = 'http://127.0.0.1:8000/api'
const placeholder = 'https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=900&q=80'

function App() {
  const [dogs, setDogs] = useState([])
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [sent, setSent] = useState(false)
  useEffect(() => { fetch(`${API}/dogs/?search=${search}`).then(r => r.json()).then(setDogs).catch(() => setDogs([])) }, [search])
  const enquire = async event => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    await fetch(`${API}/enquiries/`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({listing:selected.id, buyer_name:form.get('name'), email:form.get('email'), phone:form.get('phone'), message:form.get('message')})})
    setSent(true)
  }
  return <><header><a className="brand" href="#top">Paws <span>&</span> Homes</a><nav><a href="#dogs">Find a dog</a><a href="#promise">Our promise</a><a className="admin" href="http://127.0.0.1:8000/admin/">Admin portal</a></nav></header>
  <main id="top"><section className="hero"><div><p className="eyebrow">ETHICAL BREED MATCHING</p><h1>Bring home a<br/><em>best friend.</em></h1><p className="lead">Thoughtfully raised, health-checked dogs from responsible sellers—matched with families who will love them well.</p><a className="button" href="#dogs">Meet our dogs <b>→</b></a></div><div className="hero-image"><img src={placeholder}/><div className="badge">♥<br/><small>Healthy<br/>happy homes</small></div></div></section>
  <section id="dogs" className="listings"><div className="section-head"><div><p className="eyebrow">AVAILABLE NOW</p><h2>Dogs looking for their people</h2></div><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search breed or location"/></div><div className="grid">{dogs.map(dog=><article className="card" key={dog.id}><img src={dog.image || placeholder}/><div className="card-body"><span>{dog.status}</span><h3>{dog.name}</h3><p>{dog.breed} · {dog.age_months} months · {dog.gender}</p><div className="price">₹{Number(dog.price).toLocaleString('en-IN')} <button onClick={()=>{setSelected(dog);setSent(false)}}>Enquire</button></div></div></article>)}{!dogs.length&&<p className="empty">No listings yet. Add your first dog through the admin portal.</p>}</div></section>
  <section id="promise" className="promise"><p className="eyebrow">THE PAWS & HOMES PROMISE</p><h2>Every good home starts<br/>with confidence.</h2><div><p>✓ Health and vaccination records</p><p>✓ Responsible breeder standards</p><p>✓ Personal support before and after</p></div></section></main>
  {selected&&<div className="modal"><div className="dialog"><button className="close" onClick={()=>setSelected(null)}>×</button>{sent?<><h2>Thank you!</h2><p>Your enquiry for {selected.name} has been sent. The seller will be in touch soon.</p></>:<><p className="eyebrow">ENQUIRE ABOUT {selected.name}</p><h2>Take the next step</h2><form onSubmit={enquire}><input name="name" placeholder="Your name" required/><input name="email" type="email" placeholder="Email address" required/><input name="phone" placeholder="Phone number" required/><textarea name="message" placeholder="Tell us about the home you can offer"/><button className="button">Send enquiry →</button></form></>}</div></div>}</> }
createRoot(document.getElementById('root')).render(<App />)
