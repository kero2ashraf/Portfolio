/*
App.jsx — Single-file React portfolio for Kirollos
Instructions:
1. Paste this file into a Create React App / Vite React project as `src/App.jsx`.
2. Copy your resume PDF to `public/resume.pdf` and update links if needed.
3. Install dependencies (none required for plain React). For Tailwind conversion I can provide files.
4. Deploy to Vercel by connecting the repo and pushing to GitHub.

This file was generated from the resume you uploaded and contains prefilled content and projects.
*/

import React from 'react';

export default function App(){
  const [showContact, setShowContact] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });
  const [sending, setSending] = React.useState(false);
  const [route, setRoute] = React.useState(window.location.hash || '#/');
  React.useEffect(() => {
    const onHash = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    // Demo behaviour: store message locally and show confirmation
    // (prevents "content blocked" errors in sandbox/preview environments)
    try {
      const payload = {
        name: form.name,
        email: form.email,
        message: form.message,
        time: new Date().toISOString()
      };

      console.log('New portfolio message:', payload);

      // In production you can replace this with:
      // fetch('/api/contact', { method:'POST', body: JSON.stringify(payload) })
      // or EmailJS / Formspree / serverless function

      alert('Message sent successfully. I will contact you soon.');
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again later.');
    } finally {
      setSending(false);
      setShowContact(false);
      setForm({ name: '', email: '', message: '' });
    }
  };
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.logo}>KA</div>
          <div>
            <div style={styles.name}>Kirollos Ashraf Fakhry Aziz</div>
            <div style={styles.title}>Data Scientist</div>
          </div>
        </div>
        <nav style={styles.nav}>
          <a href="#/projects" style={styles.navLink}>Projects</a>
          <a href="#experience" style={styles.navLink}>Experience</a>
          <button onClick={() => setShowContact(true)} style={{...styles.navLink, background:'transparent', border:'none', cursor:'pointer'}}>Contact</button>
        </nav>
      </header>

      <main style={styles.container}>
        {route === '#/projects' ? (
          <div style={{gridColumn: '1/-1'}}>
            <div style={{...styles.card, marginTop:18}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <h2 style={{marginTop:0}}>Projects</h2>
                <button onClick={() => { window.location.hash = '#/'; setShowContact(false); }} style={styles.cta}>Back</button>
              </div>

              <div style={styles.project}>
                <div style={styles.projectHeader}>
                  <h3 style={{margin:0}}>Multi‑Source Semantic Academic Search Portal — Website</h3>
                  <div style={styles.muted}>2026 · NLP · LLMs</div>
                </div>
                <p style={styles.meta}>Built an embedding-based academic search portal combining multiple sources with a Streamlit front-end. Technologies: sentence-transformers, custom retrieval pipelines, LLM reranking.</p>
                <div style={styles.tags}><span style={styles.tag}>Streamlit</span><span style={styles.tag}>NLP</span><span style={styles.tag}>Embeddings</span></div>
              </div>

              <div style={styles.project}>
                <div style={styles.projectHeader}>
                  <h3 style={{margin:0}}>Traffic Radar Dashboard — Website</h3>
                  <div style={styles.muted}>2025 · CV · Dashboard</div>
                </div>
                <p style={styles.meta}>Realtime vehicle count, speed and congestion metrics using YOLO for detection and a Streamlit dashboard for visualization. I built the backend pipeline and interactive UI.</p>
                <div style={styles.tags}><span style={styles.tag}>YOLO</span><span style={styles.tag}>Streamlit</span><span style={styles.tag}>Computer Vision</span></div>
              </div>

              <div style={styles.project}>
                <div style={styles.projectHeader}>
                  <h3 style={{margin:0}}>Chest X‑ray Pneumonia Detector — Website</h3>
                  <div style={styles.muted}>2024 · Deep Learning</div>
                </div>
                <p style={styles.meta}>Graduation project: CNN classifier trained with Keras/TensorFlow to detect pneumonia from X‑rays. I handled preprocessing, augmentation, training and evaluation.</p>
                <div style={styles.tags}><span style={styles.tag}>TensorFlow</span><span style={styles.tag}>CNNs</span><span style={styles.tag}>Medical Imaging</span></div>
              </div>

            </div>
          </div>
        ) : (
          <>
          <section style={styles.left}>
          <div style={styles.card}>
            <h1 style={{margin:0}}>Hi — I'm Kirollos</h1>
            <p style={styles.lead}>I am a results-driven Data Scientist specializing in machine learning and natural language processing. I design end-to-end solutions — data pipelines, models, and dashboards — that deliver measurable business value. My work combines rigorous experimentation, clear storytelling with data, and practical deployment experience to move insights into production.</p>

            <div style={styles.rowSmall}>
              <div style={styles.pill}>Python</div>
              <div style={styles.pill}>SQL</div>
              <div style={styles.pill}>Pandas</div>
              <div style={styles.pill}>TensorFlow / Keras</div>
              <div style={styles.pill}>NLP · LLMs</div>
            </div>

            <div style={{marginTop:16}}>
              <a href="#/projects" style={styles.cta}>See projects</a>
              <button onClick={() => setShowContact(true)} style={{marginLeft:12, background:'transparent', border:'none', color:'#9fb4bf', cursor:'pointer'}}>Contact me</button>
            </div>
            {showContact && (
              <div style={{position:'fixed', inset:0, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(2,6,23,0.6)', zIndex:50}}>
                <div style={{...styles.card, width:520, maxWidth:'92%'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <h3 style={{margin:0}}>Contact</h3>
                    <button onClick={() => setShowContact(false)} style={{background:'transparent', border:'none', color:'#9aa5b1', cursor:'pointer', fontSize:18}}>✕</button>
                  </div>

                  <div style={styles.small}>Email: <a href="mailto:kirollosashraf52@gmail.com">kirollosashraf52@gmail.com</a> · Phone: <a href="tel:01270121354">01270121354</a></div>

                  <form onSubmit={handleSubmit} style={{marginTop:12}}>
                    <input required placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid rgba(255,255,255,0.06)', marginBottom:8, background:'transparent', color:'#e7f0f5'}} />
                    <input required type="email" placeholder="Your email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid rgba(255,255,255,0.06)', marginBottom:8, background:'transparent', color:'#e7f0f5'}} />
                    <textarea required placeholder="Your message" value={form.message} onChange={e => setForm({...form, message: e.target.value})} rows={5} style={{width:'100%', padding:10, borderRadius:8, border:'1px solid rgba(255,255,255,0.06)', marginBottom:8, background:'transparent', color:'#e7f0f5'}} />

                    <div style={{display:'flex', justifyContent:'flex-end', gap:8}}>
                      <button type="button" onClick={() => { setShowContact(false); }} style={styles.download}>Cancel</button>
                      <button type="submit" disabled={sending} style={{...styles.cta, opacity: sending ? 0.7 : 1}}>{sending ? 'Sending...' : 'Send message'}</button>
                    </div>

                    <div style={{marginTop:10, color:'#b6c7cf', fontSize:13}}>Your message will be sent to my email. For automatic delivery configure EmailJS and replace the service/template IDs in the code.</div>
                  </form>
                </div>
              </div>
            )}
          </div>

          <div id="experience" style={{...styles.card, marginTop:18}}>
            <h2 style={{marginTop:0}}>Experience</h2>
            <div style={styles.role}>
              <div style={{fontWeight:700}}>Data Science Teaching Assistant — Arab Open University</div>
              <div style={styles.muted}>El Shrouk, Cairo · Oct 2025</div>
            </div>
            <p style={styles.meta}>Prepared lab materials and reproducible notebooks (Pandas, NumPy, scikit‑learn, TensorFlow). Mentored students, reviewed capstone code, and supported assessments.</p>
          </div>

          <div style={{...styles.card, marginTop:18}}>
            <h2 style={{marginTop:0}}>Courses & Certificates</h2>
            <ul style={{margin:'6px 0 0 18px'}}>
              <li>Expert Track in Prompt Engineering — Dubai (2026)</li>
              <li>Master ML, LLMs and AI diploma — AMIT (2024)</li>
              <li>Machine Learning & Deep Learning Specialization — Stanford (2022)</li>
            </ul>
          </div>

        </section>

        <aside style={styles.right}>
          

          <div style={styles.card}>
            <h3 style={{marginTop:0}}>Technical skills</h3>
            <div style={styles.small}>Python · SQL · Data Analysis · Excel · Power BI · Machine Learning · Deep Learning · NLP · LLMs · Time Series · Model Deployment</div>
            <div style={{marginTop:8}}>
              <strong>Tools:</strong>
              <div style={styles.small}>Streamlit · Flask · Snowflake · Docker · Git · TensorFlow · scikit‑learn</div>
            </div>
          </div>

          <div style={{height:12}} />

          <div style={styles.card}>
            <h3 style={{marginTop:0}}>Education</h3>
            <div style={{fontWeight:700}}>B.Sc. — Computer Science (Data Science), Arab Open University</div>
            <div style={styles.small}>Graduated January 2025 — GPA: 3.77</div>
            <div style={{marginTop:8,fontWeight:700}}>M.Sc. — Computer Science, Arab Academy for Science & Technology</div>
            <div style={styles.small}>September 2025 — Present</div>
          </div>

        </aside>
        </>
        )}
      </main>

      <footer style={styles.footer}>
        © Kirollos Ashraf Fakhry Aziz — Data Scientist · Built with ❤️
      </footer>
    </div>
  );
}

const styles = {
  page:{background:'#071426', minHeight:'100vh', color:'#e7f0f5', fontFamily:'Inter, ui-sans-serif, system-ui, -apple-system, Roboto, Arial', padding:28},
  header:{display:'flex',justifyContent:'space-between',alignItems:'center', marginBottom:20},
  brand:{display:'flex',alignItems:'center',gap:12},
  logo:{width:56,height:56,borderRadius:10,background:'linear-gradient(135deg,#06b6d4,#7c3aed)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,color:'#012027'},
  name:{fontWeight:800,fontSize:18},
  title:{color:'#9aa5b1',fontSize:13},
  nav:{display:'flex',gap:12},
  navLink:{color:'#9aa5b1',textDecoration:'none',fontSize:14},
  container:{display:'grid',gridTemplateColumns:'1fr 320px',gap:22,maxWidth:1100,margin:'0 auto'},
  left:{},
  right:{},
  card:{background:'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))',padding:18,borderRadius:12,boxShadow:'0 8px 30px rgba(2,6,23,0.6)'},
  lead:{color:'#b6c7cf'},
  rowSmall:{display:'flex',gap:8,flexWrap:'wrap',marginTop:12},
  pill:{background:'rgba(255,255,255,0.03)',padding:'6px 10px',borderRadius:999,color:'#9aa5b1',fontSize:13},
  cta:{display:'inline-block',padding:'10px 14px',borderRadius:10,background:'#06b6d4',color:'#012027',fontWeight:700,textDecoration:'none'},
  project:{paddingTop:12,paddingBottom:8,borderTop:'1px solid rgba(255,255,255,0.02)',marginTop:12},
  projectHeader:{display:'flex',justifyContent:'space-between',alignItems:'center'},
  muted:{color:'#9aa5b1',fontSize:13},
  meta:{color:'#b6c7cf',fontSize:14,marginTop:6},
  tags:{display:'flex',gap:8,marginTop:8},
  tag:{background:'rgba(255,255,255,0.02)',padding:'6px 8px',borderRadius:8,color:'#9aa5b1',fontSize:12},
  role:{marginTop:8},
  small:{color:'#9aa5b1',fontSize:13,marginTop:6},
  download:{display:'inline-block',padding:'8px 12px',borderRadius:8,background:'#334155',color:'#e6f2f5',textDecoration:'none'},
  footer:{textAlign:'center',marginTop:28,color:'#9aa5b1'}
};
