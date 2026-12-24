async function loadProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  try {
    const res = await fetch('./data/products.json');
    const products = await res.json();
    grid.innerHTML = products.map(p => `
      <article class="card">
        <h3>${p.name}</h3>
        <p class="meta">${p.category} · ${p.region}</p>
        <p>${p.description}</p>
        <p class="meta">By ${p.farmer}</p>
        <p>${p.available ? '✅ Available' : '⏳ Coming soon'}</p>
      </article>
    `).join('');
  } catch (e) {
    grid.innerHTML = '<p>Could not load products right now.</p>';
  }
}

async function loadFarmers() {
  const grid = document.getElementById('farmer-grid');
  if (!grid) return;
  try {
    const res = await fetch('./data/farmers.json');
    const farmers = await res.json();
    grid.innerHTML = farmers.map(f => `
      <article class="card">
        <h3>${f.name}</h3>
        <p class="meta">${f.location}</p>
        <p><strong>Practice:</strong> ${f.practice}</p>
        <p><strong>Products:</strong> ${f.products}</p>
        <p>${f.story}</p>
      </article>
    `).join('');
  } catch (e) {
    grid.innerHTML = '<p>Could not load farmers right now.</p>';
  }
}

loadProducts();
loadFarmers();
