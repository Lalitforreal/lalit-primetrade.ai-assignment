const API = "/api";

function showMsg(msg, color = "red") {
  const el = document.getElementById("msg");
  el.innerText = msg;
  el.className = `text-${color}-500 mb-3`;
}

// 🔒 Protect page
const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "/login";
}

// LOAD PRODUCTS
async function loadProducts() {
  try {
    const res = await fetch(`${API}/products`);
    const data = await res.json();

    const container = document.getElementById("products");
    container.innerHTML = "";

    data.data.forEach(p => {
      container.innerHTML += `
        <div class="flex justify-between bg-gray-100 p-3 rounded">
          <div>
            <p class="font-semibold">${p.name}</p>
            <p class="text-sm text-gray-500">₹${p.price}</p>
          </div>
          <button onclick="deleteProduct('${p._id}')"
            class="bg-red-500 text-white px-2 rounded">
            Delete
          </button>
        </div>
      `;
    });

  } catch {
    showMsg("Failed to load products");
  }
}

// ADD PRODUCT
async function addProduct() {
  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value.trim();

  if (!name || !price) {
    return showMsg("All fields required");
  }

  try {
    const res = await fetch(`${API}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ name, price })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    showMsg("Product added!", "green");

    loadProducts();

  } catch (err) {
    showMsg(err.message || "Error");
  }
}

// DELETE
async function deleteProduct(id) {
  try {
    await fetch(`${API}/products/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    loadProducts();

  } catch {
    showMsg("Delete failed");
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login";
}

loadProducts();