// The challenge sign-up form. Sends first name + email + consent to our server function in Frankfurt.
// The server function stores it and sends the "please confirm" email (double opt-in).
// The big year on the cover. From December 1 it shows the next year, all by itself. Without JavaScript, the year in the page shows.
(function () {
  var now = new Date()
  var year = now.getFullYear() + (now.getMonth() === 11 ? 1 : 0)
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = year })
})()

// Your own finish line: 8 weeks from today, written into every [data-finish] spot. Nothing is saved or sent.
;(function () {
  if (document.querySelector('#signup[hidden]')) return // sign-up isn't open yet, so no "start today" date
  var end = new Date()
  end.setDate(end.getDate() + 56)
  document.querySelectorAll('[data-finish]').forEach(function (el) {
    var long = el.getAttribute('data-finish') === 'line'
    var day = end.toLocaleDateString('en-US', long ? { month: 'long', day: 'numeric' } : { month: 'short', day: 'numeric' })
    el.textContent = long ? 'Start today, and your finish line is ' + day + '.' : day
  })
})()

;(function () {
  var endpoint = 'https://hhmwuwcdclxbckgaofxw.supabase.co/functions/v1/challenge-signup'
  var form = document.getElementById('signup')
  if (!form) return
  var message = document.getElementById('signup-message')
  var button = form.querySelector('button')

  function say(text, bad) {
    message.textContent = text
    message.className = 'form-message' + (bad ? ' bad' : '')
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault()
    var name = form.first_name.value.trim()
    var email = form.email.value.trim()
    if (!name) return say('Please add your first name.', true), form.first_name.focus()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say('Please check your email address.', true), form.email.focus()
    if (!form.consent.checked) return say('Please tick the box so we may send you the challenge emails.', true), form.consent.focus()

    button.disabled = true
    say('Signing you up…')
    fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ first_name: name, email: email, consent: true, website: form.website.value, page: location.pathname }),
    })
      .then(function (response) {
        if (response.status === 429) {
          button.disabled = false
          return say('So many people joined today that our emails are used up. Please try again tomorrow.', true)
        }
        if (!response.ok) throw new Error(String(response.status))
        var done = document.createElement('div')
        done.className = 'form-done'
        done.setAttribute('role', 'status')
        done.innerHTML = '<p class="eyebrow red">Almost there</p><h3 class="display-3 grit">Check your inbox</h3>' +
          '<p class="soft">We sent an email to <strong></strong>. Tap the button in it to confirm. Then your 8 weeks start.</p>' +
          '<p class="small">Nothing there in 5 minutes? Check your spam folder, or write to contact@soulcompass.online.</p>'
        done.querySelector('strong').textContent = email
        form.replaceWith(done)
        done.scrollIntoView({ block: 'center' })
      })
      .catch(function () {
        button.disabled = false
        say('That didn’t work. Please try again in a minute, or write to contact@soulcompass.online.', true)
      })
  })
})()
