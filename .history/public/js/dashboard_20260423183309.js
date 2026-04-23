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