container.innerHTML += `
  <div class="flex justify-between items-center bg-gray-50 p-3 rounded">
    <div>
      <p class="font-semibold">${p.name}</p>
      <p class="text-sm text-gray-500">₹${p.price}</p>
    </div>

    <button onclick="deleteProduct('${p._id}')"
      class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
      Delete
    </button>
  </div>
`;

async function loadProducts() {
  const res = await fetch("/api/products");
  const data = await res.json();

  const container = document.getElementById("products");
  container.innerHTML = "";

  data.data.forEach(p => {
    container.innerHTML += `
      <div>
        ${p.name} - ₹${p.price}
      </div>
    `;
  });
}

async function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;

  const token = localStorage.getItem("token");

  await fetch("/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ name, price })
  });

  loadProducts();
}