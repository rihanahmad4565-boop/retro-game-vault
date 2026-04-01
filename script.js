const API_KEY = "DEMO_KEY"; // Replace with your NASA API key
const API_URL = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

async function fetchAPOD() {
  const loader = document.getElementById('loader');
  const container = document.getElementById('apod-container');

  loader.style.display = 'block'; // Show loader

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();

    // Clear previous content
    container.innerHTML = "";

    // Create elements dynamically
    const img = document.createElement('img');
    img.src = data.url;
    img.alt = data.title;

    const title = document.createElement('h2');
    title.textContent = data.title;

    const desc = document.createElement('p');
    desc.textContent = data.explanation;

    container.appendChild(img);
    container.appendChild(title);
    container.appendChild(desc);

  } catch (error) {
    container.innerHTML = `<p>Error fetching data: ${error.message}</p>`;
  } finally {
    loader.style.display = 'none'; // Hide loader
  }
}

// Load APOD on page load
fetchAPOD();