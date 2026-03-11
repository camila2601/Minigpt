import { useState } from 'react'

export default function App() {

  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: userMessage.content
        })
      });

      const data = await response.json()

      const botMessage = {
        role: "assistant",
        content: data.response || "Sin respuesta"
      }

      setMessages(prev => [...prev, botMessage])

    } catch (error) {
      console.error("Error:", error)
    }

    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontFamily: '"Segoe UI", system-ui, sans-serif',
      display: 'flex',
      flexDirection: 'column',
    }}>

      {/* Navbar */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 24px',
        borderBottom: '1px solid #1a1a1a',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #7c4dff, #5c6bc0)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
          }}>✦</div>
          <span style={{ fontWeight: 700, fontSize: 18 }}>MINIGPT</span>
        </div>
      </nav>

      {/* Main */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 24px',
        gap: 24,
      }}>

        <h1 style={{
          fontSize: 'clamp(2rem, 6vw, 4rem)',
          fontWeight: 300,
          margin: 0
        }}>
          ¿Por dónde empezamos?
        </h1>

        {/* CHAT */}

        <div style={{
          width: "100%",
          maxWidth: 720,
          display: "flex",
          flexDirection: "column",
          gap: 12
        }}>

          {messages.map((msg, index) => (

            <div
              key={index}
              style={{
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                background: msg.role === "user" ? "#2563eb" : "#1e293b",
                padding: "12px 16px",
                borderRadius: 12,
                maxWidth: "80%"
              }}
            >
              {msg.content}
            </div>

          ))}

          {loading && (
            <div style={{
              background: "#1e293b",
              padding: "12px 16px",
              borderRadius: 12,
              width: "fit-content"
            }}>
              Escribiendo...
            </div>
          )}

        </div>

        {/* Input */}

        <div style={{
          width: '100%',
          maxWidth: 720,
          position: 'relative',
        }}>

          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder="Pregúntale a MINIGPT"
            style={{
              width: '100%',
              backgroundColor: '#0f1623',
              border: '1px solid #1e2d45',
              borderRadius: 999,
              padding: '20px 60px 20px 28px',
              color: '#ffffff',
              fontSize: 16,
              outline: 'none',
            }}
          />

          <button
            onClick={handleSubmit}
            style={{
              position: 'absolute',
              right: 16,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: input.trim() ? '#4f8ef7' : '#4a5568',
              fontSize: 20
            }}
          >
            ➤
          </button>

        </div>

      </main>
    </div>
  )
}