// ── BLOG DATA ──
const blogs = {
  ldap: {
    title: "Complete OpenLDAP Setup Guide on Ubuntu 22.04",
    category: "Tutorial · Linux",
    date: "March 15, 2026",
    readTime: "8 min",
    badge: "Tutorial",
    heroSeed: "blogA",
    heroBadge: "Tutorial",
    body: document.getElementById("articleBody").innerHTML
  },
  aes: {
    title: "AES vs DES — A Visual Comparison",
    category: "Security · Cryptography",
    date: "February 10, 2026",
    readTime: "6 min",
    badge: "Security",
    heroSeed: "blogB",
    heroBadge: "Security",
    body: `
      <p>Two of the most taught encryption algorithms in computer science are DES (Data Encryption Standard) and AES (Advanced Encryption Standard). Understanding their differences is fundamental to any cybersecurity education.</p>
      <div class="callout"><div class="callout-icon">💡</div><div class="callout-body"><strong>Quick answer:</strong> AES replaced DES because DES's 56-bit key is too short and can be brute-forced in hours with modern hardware.</div></div>
      <h2 id="step1">What is DES?</h2>
      <p>DES was published in 1977 and uses a <strong>56-bit key</strong> with a 64-bit block size. It applies 16 rounds of Feistel substitution-permutation to encrypt data. While revolutionary at the time, a 56-bit key provides only 2⁵⁶ possible keys — roughly 72 quadrillion — which sounds enormous but is crackable in under 24 hours on modern hardware.</p>
      <h2 id="step2">What is AES?</h2>
      <p>AES was adopted as the US federal standard in 2001. It supports <strong>128, 192, or 256-bit keys</strong> and uses a substitution-permutation network (not Feistel) over 10, 12, or 14 rounds respectively. AES-256 has never been practically cracked.</p>
      <img src="https://picsum.photos/seed/aes-chart/800/300" alt="AES vs DES comparison diagram">
      <h2 id="step3">Side-by-Side Comparison</h2>
      <ul>
        <li><strong>Key length:</strong> DES = 56-bit · AES = 128/192/256-bit</li>
        <li><strong>Block size:</strong> DES = 64-bit · AES = 128-bit</li>
        <li><strong>Rounds:</strong> DES = 16 · AES = 10/12/14</li>
        <li><strong>Status:</strong> DES = deprecated · AES = current standard</li>
        <li><strong>Speed:</strong> DES = slower on software · AES = hardware-accelerated (AES-NI)</li>
      </ul>
      <blockquote><p>"If you're building anything new, always use AES-256. DES is museum-piece cryptography."</p></blockquote>
      <h2 id="step4">Triple DES (3DES)</h2>
      <p>As a stopgap, 3DES applies DES three times with different keys, giving an effective 112-bit security level. It is slower than AES and NIST deprecated it in 2023. Never use it in new code.</p>
      <div class="article-tags"><span class="atag">AES</span><span class="atag">DES</span><span class="atag">Cryptography</span><span class="atag">Security</span></div>
    `
  },
  kotlin: {
    title: "Kotlin Coroutines Explained Simply",
    category: "Android · Kotlin",
    date: "January 22, 2026",
    readTime: "5 min",
    badge: "Android",
    heroSeed: "blogC",
    heroBadge: "Android",
    body: `
      <p>Coroutines are Kotlin's way of writing asynchronous code that reads like synchronous code. If you have ever written nested callbacks or struggled with RxJava, coroutines will feel like a breath of fresh air.</p>
      <div class="callout"><div class="callout-icon">💡</div><div class="callout-body"><strong>Key idea:</strong> A coroutine is a function that can be <em>suspended</em> and <em>resumed</em> without blocking a thread.</div></div>
      <h2 id="step1">The Problem Coroutines Solve</h2>
      <p>Without coroutines, making a network call in Android looks like this — callback hell:</p>
      <pre><code>fetchUser(id) { user ->
    fetchPosts(user.id) { posts ->
        fetchComments(posts[0].id) { comments ->
            // deeply nested, hard to read
        }
    }
}</code></pre>
      <h2 id="step2">With Coroutines</h2>
      <p>The same logic becomes sequential and readable:</p>
      <pre><code>viewModelScope.launch {
    val user = fetchUser(id)        // suspends, doesn't block
    val posts = fetchPosts(user.id) // resumes when ready
    val comments = fetchComments(posts[0].id)
    updateUI(comments)
}</code></pre>
      <h2 id="step3">launch vs async</h2>
      <ul>
        <li><strong>launch</strong> → Fire and forget. Returns a <code>Job</code>. Use for side effects.</li>
        <li><strong>async</strong> → Returns a <code>Deferred&lt;T&gt;</code>. Use when you need a result back with <code>.await()</code>.</li>
      </ul>
      <h2 id="step4">Coroutine Scopes in Android</h2>
      <ul>
        <li><code>viewModelScope</code> → cancelled when ViewModel is cleared</li>
        <li><code>lifecycleScope</code> → cancelled when the lifecycle owner is destroyed</li>
        <li><code>GlobalScope</code> → avoid unless you know exactly what you're doing</li>
      </ul>
      <blockquote><p>"Structured concurrency is not about running things in parallel — it is about being responsible for everything you start."</p></blockquote>
      <div class="article-tags"><span class="atag">Kotlin</span><span class="atag">Coroutines</span><span class="atag">Android</span><span class="atag">Async</span></div>
    `
  },
  factory: {
    title: "Factory Method Pattern in Android",
    category: "Architecture · Design Patterns",
    date: "December 5, 2025",
    readTime: "7 min",
    badge: "Architecture",
    heroSeed: "blogD",
    heroBadge: "Architecture",
    body: `
      <p>The Factory Method is a creational design pattern that defines an interface for creating objects but lets subclasses decide which class to instantiate. In Android development, it dramatically cleans up object creation code.</p>
      <div class="callout"><div class="callout-icon">💡</div><div class="callout-body"><strong>When to use it:</strong> When you have multiple types of an object and the creation logic is complex or likely to change.</div></div>
      <h2 id="step1">The Problem Without Factory</h2>
      <p>Imagine you have multiple payment methods in an Android app. Without a factory, every screen that needs a payment processor does this:</p>
      <pre><code>val processor = when (type) {
    "stripe"  -> StripeProcessor(apiKey, config)
    "paypal"  -> PayPalProcessor(clientId, secret)
    "upi"     -> UPIProcessor(vpa, bankCode)
    else      -> throw IllegalArgumentException("Unknown type")
}</code></pre>
      <p>This logic is duplicated everywhere and violates the <strong>Open/Closed Principle</strong>.</p>
      <h2 id="step2">The Factory Method Solution</h2>
      <pre><code>interface PaymentProcessor {
    fun processPayment(amount: Double): Result&lt;String&gt;
}

object PaymentFactory {
    fun create(type: String, config: PaymentConfig): PaymentProcessor {
        return when (type) {
            "stripe" -> StripeProcessor(config)
            "paypal" -> PayPalProcessor(config)
            "upi"    -> UPIProcessor(config)
            else     -> throw IllegalArgumentException("Unknown: $type")
        }
    }
}</code></pre>
      <h2 id="step3">Using It in a ViewModel</h2>
      <pre><code>class CheckoutViewModel(type: String, config: PaymentConfig) : ViewModel() {
    private val processor = PaymentFactory.create(type, config)

    fun pay(amount: Double) {
        viewModelScope.launch {
            val result = processor.processPayment(amount)
            // handle result
        }
    }
}</code></pre>
      <blockquote><p>"A good factory hides construction complexity so the rest of your code can focus on what to do, not how to build it."</p></blockquote>
      <h2 id="step4">Benefits in Android</h2>
      <ul>
        <li>Add new payment types without touching existing code</li>
        <li>Easily mock the factory in unit tests</li>
        <li>Works perfectly with Kotlin <code>object</code> singletons</li>
        <li>Pairs naturally with dependency injection (Hilt/Koin)</li>
      </ul>
      <div class="article-tags"><span class="atag">Kotlin</span><span class="atag">Design Patterns</span><span class="atag">Android</span><span class="atag">Architecture</span></div>
    `
  }
};

// ── LOAD BLOG ──
function loadBlog(key) {
  const blog = blogs[key];
  if (!blog) return;
  document.getElementById('pageTitle').textContent = blog.title + ' — Mustafa';
  document.getElementById('articleTitle').textContent = blog.title;
  document.getElementById('articleCategory').textContent = blog.category;
  document.getElementById('articleDate').textContent = blog.date;
  document.getElementById('readTime').textContent = blog.readTime;
  document.getElementById('heroBadge').textContent = blog.heroBadge;
  document.getElementById('heroImg').src = 'https://picsum.photos/seed/' + blog.heroSeed + '/1400/420';
  document.getElementById('articleBody').innerHTML = blog.body;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // update URL hash without reload
  history.pushState(null, '', '#' + key);
}

// ── LOAD FROM URL HASH ──
window.addEventListener('DOMContentLoaded', () => {
  const hash = location.hash.replace('#','');
  if (hash && blogs[hash]) loadBlog(hash);
});

// ── TABLE OF CONTENTS SCROLL ──
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelectorAll('.toc-item').forEach(i => i.classList.remove('active'));
  event.target.classList.add('active');
}

// ── READING PROGRESS BAR ──
window.addEventListener('scroll', () => {
  const doc = document.documentElement;
  const scrolled = doc.scrollTop;
  const total = doc.scrollHeight - doc.clientHeight;
  document.getElementById('readProgress').style.width = (scrolled / total * 100) + '%';
});

// ── THEME TOGGLE ──
let dark = false;
document.getElementById('themeToggle').addEventListener('click', () => {
  dark = !dark;
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.getElementById('themeIcon').innerHTML = dark
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    : '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
});

// ── COPY LINK ──
function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    document.getElementById('copyBtnText').textContent = 'Copied!';
    setTimeout(() => document.getElementById('copyBtnText').textContent = 'Copy Link', 2000);
  });
}