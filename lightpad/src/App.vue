<script setup>
import { ref, computed, onMounted } from 'vue'

const books = ref([
  { title:'The Silent Village', author:'Amarih', genre:'Novel', img:'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80', desc:'A gripping story of love and courage in a small Nigerian village.', chapters:[`Chapter 1\n\nThe sun was setting over Umunachi when Adaeze returned home after ten years away.`, `Chapter 2\n\nAs night fell, the village gathered around the fire. Papa Nnaji smiled. "You have come back."`] },
  { title:'Whispers of Dawn', author:'Grace James', genre:'Poetry', img:'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=800&q=80', desc:'Poems about hope, healing and new beginnings.', chapters:[`Whispers of Dawn\n\nIn the quiet before the morning,\nWhen the world holds its breath,\nI hear a whisper soft and true.`, `Rise Again\n\nRise, my heart, rise again.`] },
  { title:'Lagos Nights', author:'Amarih07', genre:'Fiction', img:'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80', desc:'Secrets, dreams and survival in Lagos.', chapters:[`Chapter 1\n\nLagos never sleeps. At 2am, danfo buses still roared through Yaba.`, `Chapter 2\n\nHe came to Lagos with N5,000 and a dream.`] },
  { title:'My Mother\'s Letter', author:'Tessy', genre:'Story', img:'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80', desc:'A touching letter that changes a life forever.', chapters:[`My Dearest Daughter,\n\nIf you are reading this, I am no longer here.`, `Live well. Love deeply.\n\nYour Mother`] },
  { title:'Echoes of Truth', author:'Nmesoma Obasi', genre:'Prose', img:'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80', desc:'Powerful prose that speaks to the soul.', chapters:[`Echoes of Truth\n\nTruth does not shout. It whispers.`, `In a world full of noise, hear your own heart.`] },
  { title:'The Last Rain', author:'Grace James', genre:'Drama', img:'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&q=80', desc:'A family drama about loss, faith and forgiveness.', chapters:[`Act One\n\nMRS. OKAFOR: They said the last rain would wash everything away.`, `Act Two\n\nSON: Mama, I have come home.`] },
  { title:'Broken Wings', author:'Amarih', genre:'Poetry', img:'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&q=80', desc:'Poems for anyone who has fallen and risen again.', chapters:[`Broken Wings\n\nI fell, but I did not break.`, `Now I fly higher.`] },
  { title:'Kingdom of Dust', author:'Grace James', genre:'Novel', img:'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80', desc:'An epic tale of power, betrayal and redemption.', chapters:[`Chapter 1\n\nIn the kingdom of Dust, the throne was empty.`, `Chapter 2\n\nThree princes fought for power.`] },
  { title:'Stars Over Benin', author:'Nmesoma Obasi', genre:'Fiction', img:'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80', desc:'Two lovers, one city, a thousand memories.', chapters:[`Chapter 1\n\nUnder the stars over Benin, Efe met Osas.`, `Chapter 2\n\nThey promised to meet again.`] },
  { title:'The Girl Who Sang', author:'Grace James', genre:'Story', img:'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', desc:'A young singer whose voice healed a town.', chapters:[`Chapter 1\n\nNgozi sang every morning by the river.`, `Chapter 2\n\nOnly her song brought light.`] },
  { title:'Shadow of Power', author:'Amarih07', genre:'Drama', img:'https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&q=80', desc:'A political drama of ambition.', chapters:[`Act One\n\nSENATOR: Power is not given, it is taken.`, `Act Two\n\nThe shadow followed him home.`] },
  { title:'Letters to Tomorrow', author:'Nmesoma Obasi', genre:'Prose', img:'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80', desc:'Letters to a future yet to come.', chapters:[`Letter One\n\nDear Tomorrow, I hope you are kinder.`, `Letter Two\n\nDear Tomorrow, I am still believing.`] },
])

const categories = [
  { icon:'fa-book-open', name:'Novels', filter:'Novel', count:'2 Stories', color:'#ffb347' },
  { icon:'fa-feather', name:'Poetry', filter:'Poetry', count:'2 Poems', color:'#f472b6' },
  { icon:'fa-pen-nib', name:'Prose', filter:'Prose', count:'2 Pieces', color:'#60a5fa' },
  { icon:'fa-theater-masks', name:'Drama', filter:'Drama', count:'2 Plays', color:'#34d399' },
]

// SEARCH + FILTER
const searchQuery = ref('')
const selectedCategory = ref('All')
const filteredBooks = computed(()=>{
  let list = books.value
  if(selectedCategory.value !== 'All') list = list.filter(b => b.genre === selectedCategory.value)
  if(searchQuery.value.trim()){
    const q = searchQuery.value.toLowerCase()
    list = list.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.genre.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q))
  }
  return list
})
function filterCategory(cat){ selectedCategory.value = cat; document.getElementById('books')?.scrollIntoView({behavior:'smooth'}) }
function clearSearch(){ searchQuery.value=''; selectedCategory.value='All' }

// READER
const selectedBook = ref(null)
const currentChapter = ref(0)
function openStory(book){ selectedBook.value = book; currentChapter.value = 0 }
function closeStory(){ selectedBook.value = null }
function nextChapter(){ if(currentChapter.value < selectedBook.value.chapters.length - 1) currentChapter.value++ }
function prevChapter(){ if(currentChapter.value > 0) currentChapter.value-- }
const currentText = computed(()=> selectedBook.value ? selectedBook.value.chapters[currentChapter.value] : '')

// AUTH
const showAuth = ref(false)
const authMode = ref('login')
const currentUser = ref(JSON.parse(localStorage.getItem('lightpad_user') || 'null'))
const authForm = ref({ name:'', email:'', password:'' })
function openAuth(mode){ authMode.value = mode; showAuth.value = true }
function closeAuth(){ showAuth.value = false }
function signup(){
  if(!authForm.value.name || !authForm.value.email || !authForm.value.password) return alert('Please fill all fields!')
  const users = JSON.parse(localStorage.getItem('lightpad_users') || '[]')
  if(users.find(u=>u.email===authForm.value.email)) return alert('Account already exists! Please login.')
  users.push({...authForm.value})
  localStorage.setItem('lightpad_users', JSON.stringify(users))
  localStorage.setItem('lightpad_user', JSON.stringify({name:authForm.value.name, email:authForm.value.email}))
  currentUser.value = {name:authForm.value.name, email:authForm.value.email}
  closeAuth(); alert(`Welcome to Lightpad, ${authForm.value.name}! 🎉`)
}
function login(){
  const users = JSON.parse(localStorage.getItem('lightpad_users') || '[]')
  const found = users.find(u=>u.email===authForm.value.email && u.password===authForm.value.password)
  if(!found) return alert('Wrong email or password! Or create account first.')
  localStorage.setItem('lightpad_user', JSON.stringify({name:found.name, email:found.email}))
  currentUser.value = {name:found.name, email:found.email}
  closeAuth(); alert(`Welcome back, ${found.name}! 👋`)
}
function logout(){ localStorage.removeItem('lightpad_user'); currentUser.value = null; alert('Logged out!') }

// ADD STORY
const newStory = ref({ title:'', genre:'Novel', desc:'', content:'', img:'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80' })
function addStory(){
  if(!currentUser.value){ openAuth('signup'); return alert('Please create account or login to publish a story!') }
  if(!newStory.value.title) return alert('Please fill Story Title!')
  books.value.unshift({ title:newStory.value.title, author:currentUser.value.name, genre:newStory.value.genre, desc:newStory.value.desc, img:newStory.value.img, chapters:[newStory.value.content || newStory.value.desc] })
  newStory.value = { title:'', genre:'Novel', desc:'', content:'', img:'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80' }
  alert('🎉 Story added! Click Read Now to read it.')
}

// COMMENTS
const comments = ref(JSON.parse(localStorage.getItem('lightpad_comments') || '{}'))
const newComment = ref('')
function bookComments(title){ return comments.value[title] || [] }
function addComment(){
  if(!currentUser.value){ openAuth('login'); return alert('Please login to comment!') }
  if(!newComment.value.trim()) return alert('Write something first!')
  const title = selectedBook.value.title
  if(!comments.value[title]) comments.value[title] = []
  comments.value[title].unshift({ user: currentUser.value.name, text: newComment.value, time: new Date().toLocaleString() })
  localStorage.setItem('lightpad_comments', JSON.stringify(comments.value))
  newComment.value = ''
}
function deleteComment(idx){
  const title = selectedBook.value.title
  comments.value[title].splice(idx,1)
  localStorage.setItem('lightpad_comments', JSON.stringify(comments.value))
}

// LIKES ❤️
const likes = ref(JSON.parse(localStorage.getItem('lightpad_likes') || '{}'))
const likedByMe = ref(JSON.parse(localStorage.getItem('lightpad_likedByMe') || '[]'))
function likeCount(title){ return likes.value[title] || 0 }
function isLiked(title){ return likedByMe.value.includes(title) }
function toggleLike(title){
  if(!likes.value[title]) likes.value[title] = 0
  if(isLiked(title)){
    likes.value[title]--
    likedByMe.value = likedByMe.value.filter(t=>t!==title)
  } else {
    likes.value[title]++
    likedByMe.value.push(title)
  }
  localStorage.setItem('lightpad_likes', JSON.stringify(likes.value))
  localStorage.setItem('lightpad_likedByMe', JSON.stringify(likedByMe.value))
}

onMounted(()=>{
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('fade-up') })
  },{threshold:.12})
  document.querySelectorAll('.book, .card-cat, .about-card-box').forEach(el=>obs.observe(el))
})
const deferredPrompt = ref(null)
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault()
  deferredPrompt.value = e
})
function installApp(){
  if(deferredPrompt.value){
    deferredPrompt.value.prompt()
  } else {
    alert('To install: Open in Chrome, tap ⋮ > Install app')
  }
}
</script>

<template>
  <div class="app">
    <nav class="nav fade-up">
      <div class="brand">
        <img src="/logo.jpg" alt="Lightpad Logo" class="logo-img" />
        <span>Light<b>pad</b></span>
      </div>
      <div class="links">
        <a href="#">Home</a><a href="#books">Books</a><a href="#categories">Categories</a><a href="#add-story">Add Story</a><a href="#about">About</a>
      </div>
      <div v-if="!currentUser" class="auth-btns">
        <button class="btn-outline" @click="openAuth('login')">Login</button>
        <button class="btn pulse-btn" @click="openAuth('signup')">Create Account</button>
        <button class="btn-outline" @click="installApp">
  <i class="fa-solid fa-mobile-screen"></i> Install App
</button>
      </div>
      <div v-else class="user-box">
        <span class="welcome">Hi, {{ currentUser.name }} 👋</span>
        <button class="btn-outline" @click="logout">Logout</button>
      </div>
    </nav>

    <!-- HOME -->
    <section class="hero" id="home">
      <div class="hero-text slide-left">
        <p class="tag fade-up"><i class="fa-solid fa-fire"></i> Nigeria's Literary Home</p>
        <h1 class="fade-up-1">Read Stories That <span>Light</span> Your Mind</h1>
        <p class="sub fade-up-2">Novels, fictional stories, poems, poetry, prose and drama — written by African voices, for the world.</p>
        <div class="hero-search fade-up-2">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input v-model="searchQuery" @keyup.enter="document.getElementById('books')?.scrollIntoView({behavior:'smooth'})" placeholder="Search stories, authors, poems..." />
          <button class="btn" @click="document.getElementById('books')?.scrollIntoView({behavior:'smooth'})">Search</button>
        </div>
        <div class="hero-btns fade-up-3">
          <a href="#books" class="btn pulse-btn">Explore Books <i class="fa-solid fa-arrow-right"></i></a>
          <a href="#add-story" class="btn-outline">+ Add Your Story</a>
        </div>
        <div class="stats fade-up-3">
          <div><b>{{ books.length }}</b><span>Stories</span></div>
          <div><b>120+</b><span>Authors</span></div>
          <div><b>10k+</b><span>Readers</span></div>
        </div>
      </div>
      <div class="hero-img-wrap slide-right">
        <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=80" class="hero-img floaty" />
        <div class="hero-badge"><i class="fa-solid fa-book-open"></i> {{ books.length }} Stories Online</div>
      </div>
    </section>

    <!-- CATEGORIES -->
    <section id="categories" class="section">
      <p class="section-tag fade-up">EXPLORE</p>
      <h2 class="fade-up-1">Browse by Category</h2>
      <p class="section-sub">Click a category to filter books instantly!</p>
      <div class="grid4">
        <div v-for="(c,i) in categories" :key="c.name" class="card-cat fade-up" :class="{active: selectedCategory===c.filter}" @click="filterCategory(c.filter)" :style="{animationDelay:(i*0.1)+'s'}">
          <div class="cat-icon" :style="{background:c.color}"><i :class="'fa-solid ' + c.icon"></i></div>
          <h3>{{ c.name }}</h3><p>{{ c.count }}</p>
          <span class="cat-arrow">{{ selectedCategory===c.filter ? '✓ Showing' : 'Explore' }} <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </div>
    </section>

    <!-- BOOKS -->
    <section id="books" class="section books-section">
      <p class="section-tag fade-up">LIBRARY</p>
      <h2 class="fade-up-1">{{ selectedCategory === 'All' ? 'Featured Books' : selectedCategory + 's' }}</h2>
      <p class="section-sub">{{ filteredBooks.length }} stories found <span v-if="searchQuery">for "{{ searchQuery }}"</span></p>

      <div class="search-bar fade-up">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input v-model="searchQuery" placeholder="Search by title, author, genre..." />
        <button v-if="searchQuery" class="clear-btn" @click="clearSearch"><i class="fa-solid fa-xmark"></i> Clear</button>
      </div>

      <div class="filter-pills fade-up">
        <button :class="['pill', selectedCategory==='All' && 'active']" @click="selectedCategory='All'">All Stories</button>
        <button :class="['pill', selectedCategory==='Novel' && 'active']" @click="selectedCategory='Novel'"><i class="fa-solid fa-book-open"></i> Novels</button>
        <button :class="['pill', selectedCategory==='Poetry' && 'active']" @click="selectedCategory='Poetry'"><i class="fa-solid fa-feather"></i> Poetry</button>
        <button :class="['pill', selectedCategory==='Prose' && 'active']" @click="selectedCategory='Prose'"><i class="fa-solid fa-pen-nib"></i> Prose</button>
        <button :class="['pill', selectedCategory==='Drama' && 'active']" @click="selectedCategory='Drama'"><i class="fa-solid fa-theater-masks"></i> Drama</button>
        <button :class="['pill', selectedCategory==='Fiction' && 'active']" @click="selectedCategory='Fiction'">Fiction</button>
        <button :class="['pill', selectedCategory==='Story' && 'active']" @click="selectedCategory='Story'">Stories</button>
      </div>

      <div v-if="filteredBooks.length===0" class="empty">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>No stories found</h3>
        <p>Try a different search or category.</p>
        <button class="btn" @click="clearSearch">Show All Stories</button>
      </div>

      <div class="grid3" v-else>
        <div v-for="(b,i) in filteredBooks" :key="b.title" class="book fade-up" :style="{animationDelay:(i*0.06)+'s'}">
          <div class="book-img-wrap">
            <img :src="b.img" />
            <span class="badge">{{ b.genre }}</span>
            <span class="comment-count"><i class="fa-solid fa-comment"></i> {{ bookComments(b.title).length }}</span>
          </div>
          <div class="book-body">
            <h3>{{ b.title }}</h3>
            <p class="author"><i class="fa-solid fa-user-pen"></i> by {{ b.author }}</p>
            <p class="desc">{{ b.desc }}</p>
            <div class="book-actions">
              <button class="like-btn" :class="{liked: isLiked(b.title)}" @click="toggleLike(b.title)">
                <i :class="isLiked(b.title) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i> {{ likeCount(b.title) }}
              </button>
              <button class="read-btn-small" @click="openStory(b)">Read Now <i class="fa-solid fa-book-open"></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ADD STORY -->
    <section id="add-story" class="section form-section">
      <p class="section-tag fade-up">WRITE & PUBLISH</p>
      <h2 class="fade-up-1"><i class="fa-solid fa-pen"></i> Add Your Story</h2>
      <p class="section-sub" v-if="!currentUser">Login or create account to publish your story!</p>
      <p class="section-sub" v-else>Publishing as <b style="color:#ffb347">{{ currentUser.name }}</b></p>
      <form @submit.prevent="addStory" class="story-form pop-in">
        <input v-model="newStory.title" placeholder="Story Title *" />
        <select v-model="newStory.genre"><option>Novel</option><option>Poetry</option><option>Prose</option><option>Drama</option><option>Fiction</option><option>Story</option></select>
        <input v-model="newStory.desc" placeholder="Short description..." />
        <textarea v-model="newStory.content" placeholder="Write your full story here..." rows="6"></textarea>
        <button type="submit" class="btn big-btn pulse-btn">Publish Story <i class="fa-solid fa-paper-plane"></i></button>
      </form>
    </section>

    <!-- ABOUT -->
    <section id="about" class="section about-section">
      <p class="section-tag fade-up">ABOUT LIGHTPAD</p>
      <h2 class="fade-up-1">Stories That Light The World</h2>
      <div class="about-grid">
        <div class="about-text slide-left">
          <p><b>Lightpad</b> is a literary website built to give African writers a home — and readers a place to discover powerful stories from anywhere in the world.</p>
          <p>Here you can read <b>novels, fictional stories, poems, poetry, prose and drama</b> written by talented authors like you.</p>
          <p>Our mission is simple: <b>to light minds, one story at a time.</b></p>
          <div class="about-points">
            <p><i class="fa-solid fa-circle-check"></i> Read free stories anytime, anywhere</p>
            <p><i class="fa-solid fa-circle-check"></i> Publish your own story in seconds</p>
            <p><i class="fa-solid fa-circle-check"></i> Discover new African authors every week</p>
            <p><i class="fa-solid fa-circle-check"></i> Enjoy novels, poetry, prose & drama in one place</p>
          </div>
          <a href="#books" class="btn">Start Reading Now <i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div class="about-img-wrap slide-right">
          <img src="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=900&q=80" class="about-img floaty" />
          <div class="about-card"><b>10k+ Readers</b><span>Join our community</span></div>
        </div>
      </div>
      <div class="about-cards">
        <div class="about-card-box fade-up"><i class="fa-solid fa-book-open"></i><h3>Read</h3><p>Enjoy thousands of stories, poems and plays for free.</p></div>
        <div class="about-card-box fade-up"><i class="fa-solid fa-pen-nib"></i><h3>Write</h3><p>Share your story with the world in just a few clicks.</p></div>
        <div class="about-card-box fade-up"><i class="fa-solid fa-users"></i><h3>Connect</h3><p>Meet authors and readers who love great literature.</p></div>
      </div>
    </section>

    <!-- READER + LIKE + COMMENTS -->
    <div v-if="selectedBook" class="reader-overlay fade-in" @click.self="closeStory">
      <div class="reader pop-in">
        <button class="close-btn" @click="closeStory"><i class="fa-solid fa-xmark"></i> Close</button>
        <img :src="selectedBook.img" class="reader-img" />
        <span class="badge inline">{{ selectedBook.genre }}</span>
        <h1>{{ selectedBook.title }}</h1>
        <p class="author">by {{ selectedBook.author }} • Chapter {{ currentChapter + 1 }} of {{ selectedBook.chapters.length }}</p>
        <div class="progress"><div class="progress-bar" :style="{width: ((currentChapter+1)/selectedBook.chapters.length*100)+'%'}"></div></div>
        <div class="reader-text">{{ currentText }}</div>

        <div class="reader-like-row">
          <button class="like-btn big" :class="{liked: isLiked(selectedBook.title)}" @click="toggleLike(selectedBook.title)">
            <i :class="isLiked(selectedBook.title) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
            {{ isLiked(selectedBook.title) ? 'Liked!' : 'Like this story' }} • {{ likeCount(selectedBook.title) }} likes
          </button>
        </div>

        <div class="nav-btns">
          <button class="btn-outline" @click="prevChapter" :disabled="currentChapter===0"><i class="fa-solid fa-arrow-left"></i> Previous Chapter</button>
          <button class="btn" @click="nextChapter" v-if="currentChapter < selectedBook.chapters.length - 1">Next Chapter <i class="fa-solid fa-arrow-right"></i></button>
          <button class="btn" @click="closeStory" v-else><i class="fa-solid fa-check"></i> Finished</button>
        </div>

        <div class="comments-box">
          <h3><i class="fa-solid fa-comments"></i> Comments ({{ bookComments(selectedBook.title).length }})</h3>
          <div v-if="!currentUser" class="login-note">
            <p>Please <b>login</b> to join the discussion!</p>
            <button class="btn" @click="openAuth('login')">Login to Comment</button>
          </div>
          <form v-else @submit.prevent="addComment" class="comment-form">
            <input v-model="newComment" placeholder="Write your comment..." />
            <button type="submit" class="btn">Post <i class="fa-solid fa-paper-plane"></i></button>
          </form>
          <div v-for="(c,idx) in bookComments(selectedBook.title)" :key="idx" class="comment-item fade-up">
            <div class="comment-avatar">{{ c.user.charAt(0).toUpperCase() }}</div>
            <div class="comment-body">
              <b>{{ c.user }}</b> <span class="comment-time">{{ c.time }}</span>
              <p>{{ c.text }}</p>
            </div>
            <button v-if="currentUser && currentUser.name===c.user" class="delete-btn" @click="deleteComment(idx)"><i class="fa-solid fa-trash"></i></button>
          </div>
          <p v-if="bookComments(selectedBook.title).length===0" style="color:#94a3b8;text-align:center;padding:16px">No comments yet. Be the first to comment! 💬</p>
        </div>
      </div>
    </div>

    <!-- LOGIN / SIGNUP -->
    <div v-if="showAuth" class="reader-overlay fade-in" @click.self="closeAuth">
      <div class="reader pop-in" style="max-width:420px">
        <button class="close-btn" @click="closeAuth"><i class="fa-solid fa-xmark"></i></button>
        <div style="text-align:center">
          <img src="/logo.jpg" style="height:70px;border-radius:12px" />
          <h2>{{ authMode === 'signup' ? 'Create Account' : 'Welcome Back' }}</h2>
          <p style="color:#94a3b8">{{ authMode === 'signup' ? 'Join Lightpad and start publishing stories!' : 'Login to continue reading & writing' }}</p>
        </div>
        <form @submit.prevent="authMode==='signup' ? signup() : login()" class="story-form" style="margin:20px 0;padding:0;background:transparent;border:none">
          <input v-if="authMode==='signup'" v-model="authForm.name" placeholder="Full Name" />
          <input v-model="authForm.email" type="email" placeholder="Email Address" />
          <input v-model="authForm.password" type="password" placeholder="Password" />
          <button type="submit" class="btn big-btn pulse-btn">{{ authMode==='signup' ? 'Create Account 🎉' : 'Login' }}</button>
        </form>
        <p style="text-align:center;color:#94a3b8">
          {{ authMode==='signup' ? 'Already have an account?' : "Don't have an account?" }}
          <a href="#" @click.prevent="authMode = authMode==='signup' ? 'login' : 'signup'" style="color:#ffb347;font-weight:700">{{ authMode==='signup' ? 'Login' : 'Create Account' }}</a>
        </p>
      </div>
    </div>

    <footer>
      <img src="/logo.jpg" class="footer-logo floaty" />
      <p>© 2026 Lightpad. Made with <i class="fa-solid fa-heart" style="color:#ffb347"></i> in Nigeria</p>
      <div class="social"><i class="fa-brands fa-x-twitter"></i><i class="fa-brands fa-instagram"></i><i class="fa-brands fa-facebook"></i><i class="fa-brands fa-youtube"></i></div>
    </footer>
  </div>
</template>

<style scoped>
@keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes pulseGlow{0%,100%{box-shadow:0 8px 20px rgba(255,122,0,.3)}50%{box-shadow:0 8px 35px rgba(255,122,0,.6)}}
@keyframes slideInLeft{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:translateX(0)}}
@keyframes slideInRight{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}
@keyframes popIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes heartPop{0%{transform:scale(1)}40%{transform:scale(1.4)}100%{transform:scale(1)}}
.fade-up{animation:fadeUp .8s ease both}
.fade-up-1{animation:fadeUp .8s .1s ease both}
.fade-up-2{animation:fadeUp .8s .2s ease both}
.fade-up-3{animation:fadeUp .8s .3s ease both}
.fade-in{animation:fadeIn .3s ease both}
.slide-left{animation:slideInLeft .9s ease both}
.slide-right{animation:slideInRight .9s ease both}
.floaty{animation:floaty 3.5s ease-in-out infinite}
.pop-in{animation:popIn .4s ease both}
.pulse-btn{animation:pulseGlow 2s ease-in-out infinite}
.app{font-family:Inter,system-ui,sans-serif;background:#0f0f12;color:#fff;min-height:100vh}
.nav{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:20px;padding:12px 32px;background:rgba(23,23,28,.97);backdrop-filter:blur(12px);position:sticky;top:0;z-index:10;border-bottom:1px solid #26262e}
.brand{display:flex;align-items:center;gap:14px;font-size:26px;font-weight:800;white-space:nowrap}.brand b{color:#ffb347}
.logo-img{height:65px;width:auto;border-radius:12px;object-fit:contain;transition:.3s}
.logo-img:hover{transform:scale(1.08) rotate(-2deg)}
.footer-logo{height:70px;border-radius:12px;margin-bottom:10px}
.links{display:flex;gap:28px;justify-content:center}
.links a{color:#ddd;text-decoration:none;font-weight:600;font-size:15px;transition:.2s;white-space:nowrap}
.links a:hover{color:#ffb347;transform:translateY(-2px)}
.auth-btns{display:flex;gap:10px;align-items:center;white-space:nowrap}
.user-box{display:flex;gap:12px;align-items:center;white-space:nowrap}
.welcome{color:#ffb347;font-weight:700}
.btn{background:linear-gradient(135deg,#ffb347,#ff7a00);color:#111;border:none;padding:11px 20px;border-radius:12px;font-weight:800;cursor:pointer;text-decoration:none;box-shadow:0 8px 20px rgba(255,122,0,.3);transition:.25s;white-space:nowrap}
.btn:hover{transform:translateY(-3px) scale(1.03)}
.btn:disabled{opacity:.4}
.btn-outline{border:1px solid #3a3a44;color:#fff;padding:11px 20px;border-radius:12px;text-decoration:none;background:transparent;cursor:pointer;font-weight:700;transition:.25s;white-space:nowrap}
.btn-outline:hover{border-color:#ffb347;color:#ffb347;transform:translateY(-2px)}
.btn-outline:disabled{opacity:.4}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;padding:64px 40px;align-items:center;background:radial-gradient(600px 300px at 20% 20%,rgba(255,179,71,.18),transparent),#0f0f12}
.hero h1{font-size:56px;line-height:1.05;margin:12px 0}.hero h1 span{color:#ffb347}
.tag{color:#ffb347;font-weight:800;letter-spacing:.5px}.sub{color:#cbd5e1;line-height:1.8;font-size:17px}
.hero-search{display:flex;align-items:center;gap:10px;background:#1a1a22;border:1px solid #333;border-radius:14px;padding:8px 12px;margin:20px 0;max-width:520px}
.hero-search i{color:#ffb347}
.hero-search input{flex:1;background:transparent;border:none;color:#fff;font-size:15px;outline:none}
.hero-search input::placeholder{color:#64748b}
.hero-img-wrap{position:relative}.hero-img{width:100%;height:440px;object-fit:cover;border-radius:24px;box-shadow:0 20px 50px rgba(0,0,0,.5)}
.hero-badge{position:absolute;bottom:16px;left:16px;background:#ffb347;color:#111;padding:10px 16px;border-radius:12px;font-weight:800;animation:floaty 3s ease-in-out infinite}
.hero-btns{display:flex;gap:12px;margin:20px 0;flex-wrap:wrap}
.stats{display:flex;gap:32px;margin-top:10px}.stats div{display:flex;flex-direction:column}.stats b{font-size:24px}.stats span{color:#94a3b8;font-size:13px}
.section{padding:64px 40px}.section h2{text-align:center;font-size:34px;margin:8px 0}
.section-tag{text-align:center;color:#ffb347;font-weight:800;letter-spacing:2px;font-size:12px}
.section-sub{text-align:center;color:#94a3b8;margin-bottom:28px}
.about-section{background:#121218}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;margin-top:32px}
.about-text p{color:#cbd5e1;line-height:1.8;font-size:16px}
.about-points{margin:20px 0;display:flex;flex-direction:column;gap:10px}
.about-points p{margin:0;color:#fff}
.about-points i{color:#ffb347;margin-right:8px}
.about-img-wrap{position:relative}
.about-img{width:100%;height:380px;object-fit:cover;border-radius:24px}
.about-card{position:absolute;bottom:16px;right:16px;background:#ffb347;color:#111;padding:14px 18px;border-radius:14px;display:flex;flex-direction:column;font-weight:800}
.about-card span{font-weight:500;font-size:13px}
.about-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:36px}
.about-card-box{background:#1a1a22;padding:26px;border-radius:18px;text-align:center;border:1px solid #26262e;transition:.3s}
.about-card-box:hover{transform:translateY(-8px);border-color:#ffb347}
.about-card-box i{font-size:28px;color:#ffb347}
.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:28px}
.card-cat{background:#1a1a22;padding:28px;border-radius:20px;text-align:center;border:1px solid #26262e;transition:all .35s cubic-bezier(.2,.8,.2,1);cursor:pointer}
.card-cat:hover{transform:translateY(-10px) scale(1.02);border-color:#ffb347;box-shadow:0 20px 40px rgba(0,0,0,.4)}
.card-cat.active{border-color:#ffb347;background:#2a2113;box-shadow:0 0 0 2px #ffb347}
.cat-icon{width:60px;height:60px;border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;font-size:24px;color:#111;transition:.3s}
.card-cat:hover .cat-icon{transform:rotate(-8deg) scale(1.1)}
.cat-arrow{color:#ffb347;font-weight:700;font-size:13px}
.books-section{background:#0f0f12}
.search-bar{display:flex;align-items:center;gap:10px;background:#1a1a22;border:1px solid #333;border-radius:14px;padding:10px 16px;max-width:640px;margin:0 auto 20px}
.search-bar i{color:#ffb347}
.search-bar input{flex:1;background:transparent;border:none;color:#fff;font-size:16px;outline:none}
.search-bar input::placeholder{color:#64748b}
.clear-btn{background:#333;color:#fff;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-weight:700}
.filter-pills{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:28px}
.pill{padding:10px 18px;border-radius:30px;border:1px solid #3a3a44;background:#1a1a22;color:#fff;font-weight:700;cursor:pointer;transition:.25s}
.pill:hover{border-color:#ffb347;color:#ffb347;transform:translateY(-2px)}
.pill.active{background:#ffb347;color:#111;border-color:#ffb347}
.empty{text-align:center;padding:60px 20px;color:#94a3b8}
.empty i{font-size:48px;color:#ffb347;margin-bottom:12px;display:block}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:10px}
.book{background:#1a1a22;border-radius:20px;overflow:hidden;border:1px solid #26262e;transition:all .35s cubic-bezier(.2,.8,.2,1)}
.book:hover{transform:translateY(-10px) scale(1.02);box-shadow:0 20px 40px rgba(0,0,0,.4)}
.book-img-wrap{position:relative;overflow:hidden}.book img{width:100%;height:210px;object-fit:cover;display:block;transition:transform .5s ease}
.book:hover img{transform:scale(1.08)}
.badge{background:#ffb347;color:#111;padding:5px 12px;border-radius:20px;font-size:12px;font-weight:800;position:absolute;top:12px;left:12px}
.badge.inline{position:static;display:inline-block}
.comment-count{position:absolute;top:12px;right:12px;background:rgba(0,0,0,.7);color:#fff;padding:5px 10px;border-radius:20px;font-size:12px;font-weight:700}
.book-body{padding:18px}.book-body h3{margin:4px 0}.desc{color:#cbd5e1;line-height:1.6}
.author{color:#ffb347;font-weight:600}
.book-actions{display:flex;gap:10px;margin-top:14px}
.like-btn{background:#121218;color:#fff;border:1px solid #333;padding:10px 16px;border-radius:10px;font-weight:800;cursor:pointer;transition:.25s;display:flex;align-items:center;gap:6px}
.like-btn:hover{border-color:#f43f5e;transform:translateY(-2px)}
.like-btn.liked{background:#f43f5e;color:#fff;border-color:#f43f5e}
.like-btn.liked i{animation:heartPop .4s ease}
.like-btn.big{padding:14px 22px;font-size:16px;width:100%;justify-content:center}
.read-btn-small{flex:1;background:#ffb347;color:#111;border:none;padding:10px 16px;border-radius:10px;font-weight:800;cursor:pointer;transition:.25s}
.read-btn-small:hover{background:#ff7a00;transform:translateY(-2px)}
.read-btn{background:#ffb347;color:#111;border:none;padding:11px 18px;border-radius:10px;font-weight:800;cursor:pointer;margin-top:12px;width:100%;transition:.25s}
.form-section{background:linear-gradient(180deg,#17171c,#0f0f12)}
.story-form{display:flex;flex-direction:column;gap:14px;max-width:680px;margin:28px auto;background:#1a1a22;padding:28px;border-radius:20px;border:1px solid #26262e}
.story-form input,.story-form select,.story-form textarea{padding:14px;border-radius:12px;border:1px solid #333;background:#121218;color:#fff;font-size:15px;width:100%;box-sizing:border-box;transition:.2s}
.story-form input:focus,.story-form textarea:focus,.story-form select:focus{outline:2px solid #ffb347;transform:scale(1.01)}
.big-btn{width:100%;padding:16px;font-size:16px}
.reader-overlay{position:fixed;inset:0;background:rgba(0,0,0,.88);display:flex;justify-content:center;align-items:flex-start;overflow-y:auto;padding:24px;z-index:50}
.reader{background:#1e1e26;max-width:800px;width:100%;border-radius:20px;padding:28px;position:relative}
.reader-img{width:100%;height:280px;object-fit:cover;border-radius:14px;margin-bottom:16px}
.reader-text{white-space:pre-line;line-height:1.9;color:#e2e8f0;font-size:17px;margin:20px 0;min-height:200px}
.reader-like-row{margin:16px 0}
.close-btn{position:absolute;top:16px;right:16px;background:#ffb347;border:none;padding:8px 14px;border-radius:8px;font-weight:700;cursor:pointer;z-index:2}
.progress{height:8px;background:#333;border-radius:10px;margin:16px 0;overflow:hidden}
.progress-bar{height:100%;background:#ffb347;transition:width .3s}
.nav-btns{display:flex;justify-content:space-between;gap:12px;margin-top:20px;flex-wrap:wrap}
.comments-box{margin-top:32px;border-top:1px solid #333;padding-top:24px}
.comments-box h3{margin-bottom:16px}
.comment-form{display:flex;gap:10px;margin-bottom:20px}
.comment-form input{flex:1;padding:12px 16px;border-radius:12px;border:1px solid #333;background:#121218;color:#fff}
.login-note{text-align:center;background:#121218;padding:20px;border-radius:14px;margin-bottom:16px}
.comment-item{display:flex;gap:12px;background:#121218;padding:14px;border-radius:14px;margin-bottom:12px;align-items:flex-start}
.comment-avatar{width:40px;height:40px;border-radius:50%;background:#ffb347;color:#111;display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0}
.comment-body{flex:1}.comment-body p{margin:4px 0;color:#cbd5e1}
.comment-time{color:#64748b;font-size:12px;margin-left:8px}
.delete-btn{background:transparent;border:none;color:#f87171;cursor:pointer;font-size:16px}
footer{text-align:center;padding:28px;color:#94a3b8;border-top:1px solid #26262e}
.social{display:flex;justify-content:center;gap:18px;margin-top:12px;font-size:20px;color:#fff}
.social i{transition:.3s;cursor:pointer}.social i:hover{color:#ffb347;transform:translateY(-4px) scale(1.2)}
@media(max-width:900px){.nav{grid-template-columns:1fr;justify-items:center;text-align:center}.links{flex-wrap:wrap;justify-content:center}.hero,.grid3,.grid4,.about-grid,.about-cards{grid-template-columns:1fr}.hero h1{font-size:38px}.logo-img{height:55px}}
</style>