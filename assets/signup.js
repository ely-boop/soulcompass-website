// The challenge sign-up form. Sends first name + email + consent to our server function in Frankfurt.
// The server function stores it and sends the "please confirm" email (double opt-in).
(function () {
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
        if (!response.ok) throw new Error(String(response.status))
        var done = document.createElement('div')
        done.className = 'form-done'
        done.setAttribute('role', 'status')
        done.innerHTML = '<p class="eyebrow red">Almost there</p><h3 class="display-3 grit">Check your inbox</h3>' +
          '<p class="soft">We sent an email to <strong></strong>. Tap the button in it to confirm. Then you get the calendar invite and the kickoff link.</p>' +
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
