const searchInput = document.getElementById('searchInput');
const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');
const resultsContainer = document.getElementById('results');

async function searchDestinations() {
  const query = searchInput.value.trim().toLowerCase();
  resultsContainer.innerHTML = '';

  if (!query) {
    resultsContainer.innerHTML = '<p class="notice">Please enter a keyword such as beach, temple, or country.</p>';
    return;
  }

  try {
    const response = await fetch('travel_recommendation_api.json');
    const data = await response.json();
    let matches = [];

    if (query === 'beach' || query === 'beaches') {
      matches = data.beaches;
    } else if (query === 'temple' || query === 'temples') {
      matches = data.temples;
    } else if (query === 'country' || query === 'countries') {
      data.countries.forEach(country => {
        matches.push(...country.cities);
      });
    } else {
      // Allow searching by specific country name as well
      data.countries.forEach(country => {
        if (country.name.toLowerCase().includes(query)) {
          matches.push(...country.cities);
        }
      });
    }

    if (matches.length === 0) {
      resultsContainer.innerHTML = '<p class="notice">No recommendations found. Try searching "beach", "temple", or "country".</p>';
      return;
    }

    matches.forEach(place => {
      const card = document.createElement('div');
      card.className = 'result-card';
      card.innerHTML = `
        <img src="${place.imageUrl}" alt="${place.name}">
        <div class="card-body">
          <h3>${place.name}</h3>
          <p>${place.description}</p>
        </div>
      `;
      resultsContainer.appendChild(card);
    });
  } catch (error) {
    console.error('Error fetching travel data:', error);
    resultsContainer.innerHTML = '<p class="notice">Unable to load recommendations.</p>';
  }
}

function clearResults() {
  searchInput.value = '';
  resultsContainer.innerHTML = '';
}

btnSearch.addEventListener('click', searchDestinations);
btnClear.addEventListener('click', clearResults);