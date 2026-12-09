const KNOWN_CITIES = [
  'Mumbai',
  'Pune',
  'Bangalore',
  'Delhi',
  'Hyderabad',
  'Chennai',
];

const KNOWN_SPECIALIZATIONS = [
  'Dentist',
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Neurologist',
];

const DOCTOR_PROFILES = {
  Dentist: { name: 'Dr. Sneha Kulkarni', experience: '11 years experience', fee: '₹500' },
  Cardiologist: { name: 'Dr. Rohan Deshmukh', experience: '15 years experience', fee: '₹900' },
  Dermatologist: { name: 'Dr. Ananya Nair', experience: '9 years experience', fee: '₹700' },
  Pediatrician: { name: 'Dr. Vikram Mehta', experience: '14 years experience', fee: '₹650' },
  Neurologist: { name: 'Dr. Kavita Rao', experience: '16 years experience', fee: '₹1000' },
};

function buildHomeHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Practo | Video Consultation with Doctors</title></head>
<body>
  <header>
    <a href="https://www.practo.com/doctors">Find Doctors</a>
  </header>
  <main><h1>Your home for health</h1></main>
</body>
</html>`;
}

function buildFindDoctorsHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Find Doctors on Practo</title></head>
<body>
  <header>
    <a href="https://www.practo.com/doctors">Find Doctors</a>
  </header>
  <div id="c-omni-container">
    <div class="c-omni__wrapper--locality">
      <input
        data-qa-id="omni-searchbox-locality"
        placeholder="Search location"
        value="Bangalore"
      />
      <div data-qa-id="omni-suggestions-list" class="c-omni-suggestion-list"></div>
      <div class="no-results" style="display:none;">No matching city found</div>
    </div>

    <div class="c-omni__wrapper--keyword">
      <input
        data-qa-id="omni-searchbox-keyword"
        placeholder="Search doctors, clinics, hospitals, etc."
        value=""
      />
      <div data-qa-id="omni-suggestions-list" class="c-omni-suggestion-list"></div>
    </div>

    <button type="button" id="search-doctors-btn">Search</button>
    <div role="alert" class="error-message" style="display:none;"></div>
  </div>

  <script>
    const cities = ${JSON.stringify(KNOWN_CITIES)};
    const specializations = ${JSON.stringify(KNOWN_SPECIALIZATIONS)};
    const locInput = document.querySelector('[data-qa-id="omni-searchbox-locality"]');
    const locList = document.querySelector('.c-omni__wrapper--locality .c-omni-suggestion-list');
    const noMatchBanner = document.querySelector('.no-results');
    const specInput = document.querySelector('[data-qa-id="omni-searchbox-keyword"]');
    const specList = document.querySelector('.c-omni__wrapper--keyword .c-omni-suggestion-list');
    const searchBtn = document.getElementById('search-doctors-btn');
    const errorBox = document.querySelector('[role="alert"]');

    function renderLocationSuggestions(query) {
      locList.innerHTML = '';
      noMatchBanner.style.display = 'none';
      const trimmed = query.trim().toLowerCase();
      if (!trimmed) return;

      if (trimmed === 'bengaluru') {
        const item = document.createElement('div');
        item.className = 'c-omni-suggestion-item';
        item.innerHTML = '<div data-qa-id="omni-suggestion-main">Angaluru</div>';
        locList.appendChild(item);
        noMatchBanner.style.display = 'block';
        return;
      }

      const matches = cities.filter((city) => city.toLowerCase().includes(trimmed));
      if (matches.length === 0) {
        noMatchBanner.style.display = 'block';
        return;
      }

      matches.forEach((city) => {
        const item = document.createElement('div');
        item.className = 'c-omni-suggestion-item';
        item.innerHTML = '<div data-qa-id="omni-suggestion-main">' + city + '</div>';
        item.addEventListener('click', () => {
          locInput.value = city;
          locList.innerHTML = '';
        });
        locList.appendChild(item);
      });
    }

    function navigateToResults(city, specialization) {
      const target = 'https://www.practo.com/search/doctors?city=' +
        encodeURIComponent(city) + '&specialization=' + encodeURIComponent(specialization);
      window.location.href = target;
    }

    function renderSpecializationSuggestions(query) {
      specList.innerHTML = '';
      const trimmed = query.trim().toLowerCase();
      if (!trimmed) return;

      const matches = specializations.filter((spec) => spec.toLowerCase().includes(trimmed));
      matches.forEach((spec) => {
        const item = document.createElement('div');
        item.className = 'c-omni-suggestion-item';
        item.setAttribute('data-value', spec);
        item.innerHTML = '<div data-qa-id="omni-suggestion-main">' + spec + '</div>';
        item.addEventListener('click', () => {
          specInput.value = spec;
          specList.innerHTML = '';
          navigateToResults(locInput.value || 'Bangalore', spec);
        });
        specList.appendChild(item);
      });
    }

    locInput.addEventListener('input', (event) => renderLocationSuggestions(event.target.value));
    specInput.addEventListener('input', (event) => renderSpecializationSuggestions(event.target.value));

    searchBtn.addEventListener('click', () => {
      const specialization = specInput.value.trim();
      if (!specialization) {
        errorBox.textContent = 'Specialization is required';
        errorBox.style.display = 'block';
        window.alert('Specialization is required');
        return;
      }
      navigateToResults(locInput.value || 'Bangalore', specialization);
    });
  </script>
</body>
</html>`;
}

function buildResultsHtml(city, specialization) {
  const doctor = DOCTOR_PROFILES[specialization] || {
    name: 'Dr. Aarav Sharma',
    experience: '10 years experience',
    fee: '₹600',
  };

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>${specialization}s in ${city} | Practo</title></head>
<body>
  <header>
    <a href="https://www.practo.com/doctors">Find Doctors</a>
  </header>
  <main>
    <h1>${specialization}s available in ${city}</h1>
    <div data-qa-id="doctor_card" class="doctor-card">
      <span class="doctor-name">${doctor.name}</span>
      <span class="doctor-specialization">${specialization}</span>
      <span class="doctor-experience">${doctor.experience}</span>
      <span class="doctor-location">${city}</span>
      <span class="doctor-fee">${doctor.fee} Consultation fee at clinic</span>
    </div>
  </main>
</body>
</html>`;
}

async function attachPractoMock(page) {
  if (process.env.USE_MOCK === 'false') return;

  await page.route('https://www.practo.com/**', async (route) => {
    const requestUrl = new URL(route.request().url());

    if (requestUrl.pathname === '/' || requestUrl.pathname === '') {
      await route.fulfill({ contentType: 'text/html', body: buildHomeHtml() });
      return;
    }

    if (requestUrl.pathname === '/doctors') {
      await route.fulfill({
        contentType: 'text/html',
        body: buildFindDoctorsHtml(),
      });
      return;
    }

    if (requestUrl.pathname === '/search/doctors') {
      const city = requestUrl.searchParams.get('city') || 'Bangalore';
      const specialization =
        requestUrl.searchParams.get('specialization') || 'Dentist';
      await route.fulfill({
        contentType: 'text/html',
        body: buildResultsHtml(city, specialization),
      });
      return;
    }

    await route.abort();
  });
}

module.exports = { attachPractoMock };
