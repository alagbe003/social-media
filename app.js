// Simple client-side feed for the Chirp template
const STORAGE_KEY = 'chirp_feed_v1'

const defaults = [
  {id: genId(), name: 'Open Source Bot', handle: '@oss', text: 'Welcome to Chirp — a minimal Twitter-like template. Fork and build on it!', likes: 12, reposts: 3, time: Date.now()-3600_000},
  {id: genId(), name: 'Dev Demo', handle: '@demo', text: 'Static front-end templates are great for prototyping UX.', likes: 5, reposts: 1, time: Date.now()-1200_000}
]

let feed = loadFeed()

const feedEl = document.getElementById('feed')
const compose = document.getElementById('compose')
const composeText = document.getElementById('compose-text')
const postBtn = document.getElementById('post-btn')
const cancelBtn = document.getElementById('cancel-btn')
const newPostBtn = document.getElementById('new-post-btn')
const charCount = document.getElementById('char-count')

function init(){
  renderFeed()
  // wire compose controls
  newPostBtn.addEventListener('click', ()=>{ openCompose() })
  cancelBtn.addEventListener('click', ()=>{ closeCompose() })
  postBtn.addEventListener('click', onPost)
  composeText.addEventListener('input', ()=>{ charCount.textContent = 280 - composeText.value.length })
}

function openCompose(){
  compose.style.display = 'block'
  compose.setAttribute('aria-hidden', 'false')
  composeText.focus()
}
function closeCompose(){
  compose.style.display = 'none'
  compose.setAttribute('aria-hidden', 'true')
  composeText.value = ''
  charCount.textContent = 280
}

function onPost(){
  const text = composeText.value.trim()
  if(!text) return alert('Write something first')
  const post = {id: genId(), name:'You', handle:'@you', text, likes:0, reposts:0, time: Date.now()}
  feed.unshift(post)
  saveFeed()
  renderFeed()
  closeCompose()
}

function renderFeed(){
  feedEl.innerHTML = ''
  for(const p of feed){
    const postEl = document.createElement('article')
    postEl.className = 'post'
    postEl.innerHTML = `
      <div class="meta">
        <div class="avatar">${p.name.charAt(0)}</div>
        <div>
          <div class="name">${escapeHtml(p.name)} <span class="handle">${escapeHtml(p.handle)}</span></div>
          <div class="time">${timeAgo(p.time)}</div>
        </div>
      </div>
      <div class="text">${escapeHtml(p.text)}</div>
      <div class="actions">
        <button data-action="like" data-id="${p.id}">❤ ${p.likes}</button>
        <button data-action="repost" data-id="${p.id}">🔁 ${p.reposts}</button>
      </div>
    `
    feedEl.appendChild(postEl)
  }
  // attach action handlers
  document.querySelectorAll('.post .actions button').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = e.currentTarget.dataset.id
      const action = e.currentTarget.dataset.action
      handleAction(id, action)
    })
  })
}

function handleAction(id, action){
  const idx = feed.findIndex(x=>x.id===id)
  if(idx===-1) return
  if(action==='like') feed[idx].likes++
  if(action==='repost') feed[idx].reposts++
  saveFeed()
  renderFeed()
}

function loadFeed(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY)
    if(raw) return JSON.parse(raw)
  }catch(e){/*ignore*/}
  return defaults.slice()
}

function saveFeed(){
  try{localStorage.setItem(STORAGE_KEY, JSON.stringify(feed))}catch(e){console.warn('Save failed', e)}
}

function genId(){ return Math.random().toString(36).slice(2,9) }
function escapeHtml(s){ return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') }
function timeAgo(ts){
  const s = Math.floor((Date.now()-ts)/1000)
  if(s<60) return `${s}s`
  if(s<3600) return `${Math.floor(s/60)}m`
  if(s<86400) return `${Math.floor(s/3600)}h`
  return `${Math.floor(s/86400)}d`
}

init()
