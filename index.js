const container = document.getElementById("product-container");
fetch("https://dummyjson.com/products")
  .then(res => res.json())
  .then(data => {
    const products = data.products;

    products.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}">
        <h3>${product.brand}</h3>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Price:</strong> $${product.price}</p>
        <p><strong>Rating:</strong> ${product.rating}</p>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => {
    console.log("Error fetching data:", error);
  });