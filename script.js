document.addEventListener('DOMContentLoaded', () => {

  // ================== SIGN UP ==================
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      try {
        const res = await fetch('http://localhost:5000/api/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });
        const data = await res.json();
        alert(data.message);
        if (res.ok) window.location.href = 'login.html';
      } catch (err) {
        alert('Error signing up');
      }
    });
  }

  // ================== LOGIN ==================
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;

      try {
        const res = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        alert(data.message);
        if (res.ok) window.location.href = 'job listing page.html';
      } catch (err) {
        alert('Login failed');
      }
    });
  }

  // ================== RESET PASSWORD ==================
  const resetForm = document.getElementById('resetForm');
  if (resetForm) {
    resetForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('resetEmail').value;
      const newPassword = document.getElementById('newPassword').value;

      try {
        const res = await fetch('http://localhost:5000/api/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, newPassword })
        });
        const data = await res.json();
        alert(data.message);
        if (res.ok) setTimeout(() => { window.location.href = 'login.html'; }, 1500);
      } catch (err) {
        alert('Password reset failed');
      }
    });
  }

  // ================== DAILY WAGE FORM ==================
  const dailyWageForm = document.getElementById('dailyWageForm');
  if (dailyWageForm) {
    dailyWageForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(dailyWageForm);
      const data = Object.fromEntries(formData.entries());

      try {
        const res = await fetch('http://localhost:5000/api/daily-wage', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
          const existingJobs = JSON.parse(localStorage.getItem('appliedJobs')) || [];
          existingJobs.push({
            job: data.job,
            name: data.name,
            date: new Date().toLocaleString()
          });
          localStorage.setItem('appliedJobs', JSON.stringify(existingJobs));
          window.location.href = 'applied.html';
        } else {
          alert(result.message || "Error submitting daily wage application");
        }
      } catch (err) {
        console.error(err);
        alert("Error submitting daily wage application");
      }
    });
  }

  // ================== SALARIED FORM ==================
  const salariedForm = document.getElementById('salariedForm');
  if (salariedForm) {
    salariedForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(salariedForm);
      const data = Object.fromEntries(formData.entries());

      try {
        const res = await fetch('http://localhost:5000/api/salaried', {
          method: 'POST',
          body: formData
        });

        const result = await res.json();

        if (res.ok) {
          const existingJobs = JSON.parse(localStorage.getItem('appliedJobs')) || [];
          existingJobs.push({
            job: data.job || 'Salaried Job',
            name: data.name,
            date: new Date().toLocaleString()
          });
          localStorage.setItem('appliedJobs', JSON.stringify(existingJobs));
          window.location.href = 'applied.html';
        } else {
          alert(result.message || "Error submitting salaried worker application");
        }
      } catch (err) {
        console.error(err);
        alert("Error submitting salaried worker application");
      }
    });
  }

  // ================== SELF-EMPLOYED FORM ==================
  const selfEmployedForm = document.getElementById('selfEmployedForm');
  if (selfEmployedForm) {
    selfEmployedForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(selfEmployedForm);
      const data = Object.fromEntries(formData.entries());

      try {
        const res = await fetch('http://localhost:5000/api/self-employed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
          const existingJobs = JSON.parse(localStorage.getItem('appliedJobs')) || [];
          existingJobs.push({
            job: data.job || 'Self-Employed Work',
            name: data.name,
            date: new Date().toLocaleString()
          });
          localStorage.setItem('appliedJobs', JSON.stringify(existingJobs));
          window.location.href = 'applied.html';
        } else {
          alert(result.message || "Error submitting self-employed application");
        }
      } catch (err) {
        console.error(err);
        alert("Error submitting self-employed application");
      }
    });
  }

  // ================== GIG WORKERS FORM ==================
  const gigForm = document.getElementById('gigForm');
  if (gigForm) {
    gigForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(gigForm);
      const data = Object.fromEntries(formData.entries());

      try {
        const res = await fetch('http://localhost:5000/api/gig-worker', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
          const existingJobs = JSON.parse(localStorage.getItem('appliedJobs')) || [];
          existingJobs.push({
            job: data.job || 'Gig Work',
            name: data.name,
            date: new Date().toLocaleString()
          });
          localStorage.setItem('appliedJobs', JSON.stringify(existingJobs));
          window.location.href = 'applied.html';
        } else {
          alert(result.message || "Error submitting gig worker application");
        }
      } catch (err) {
        console.error(err);
        alert("Error submitting gig worker application");
      }
    });
  }

});
