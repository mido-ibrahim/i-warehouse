
fetch('i-warehouse.json')
  .then(res => res.json())
  .then(data => {
    const thumbsEl = document.getElementById('thumbs');
    const viewerEl = document.getElementById('viewer');
    const inventoryValueEl = document.getElementById('inventoryValue');

    let thumbsHtml = '';
    for (let i = 0; i < data.length; i++) {
      const itemData = data[i];
      thumbsHtml += `
        <a href="#device-${itemData.id}" class="left-image">
          <img src="${itemData.image}" alt="device ${itemData.id}">
          <h2>${itemData.name}</h2>
        </a>
      `;
    }
    thumbsEl.innerHTML = thumbsHtml;

    let viewerHtml = '';
    let totalValue = 0;

    for (let i = 0; i < data.length; i++) {
      const itemData = data[i];
      const itemValue = Number(itemData.price) * Number(itemData.quantity);
      totalValue += itemValue;

      const itemTags = itemData.tags.join(', ');
      const createdAtText = new Date(itemData.createdAt).toLocaleDateString();

      viewerHtml += `
        <div id="device-${itemData.id}" class="device1-info">
          <div class="device-top">
            <img src="${itemData.image}" alt="device ${itemData.id}">

            <div class="device-fields">
              <h2>${itemData.name}</h2>
              <p><strong>ID:</strong> ${itemData.id}</p>
              <p><strong>Tags:</strong> ${itemTags}</p>
              <p><strong>Quantity:</strong> ${itemData.quantity}</p>
              <p><strong>Price:</strong> $${Number(itemData.price).toFixed(2)}</p>
              <p><strong>Created At:</strong> ${createdAtText}</p>
            </div>
          </div>

          <div class="device-description">
            <h3>الوصف</h3>
            <p>${itemData.description || 'لا يوجد وصف متاح.'}</p>
          </div>
        </div>
      `;
    }

    viewerEl.innerHTML = viewerHtml;
    inventoryValueEl.textContent = `Total inventory value: $${totalValue.toFixed(2)}`;
  })
  .catch(err => {
    console.error(err);
    document.getElementById('thumbs').innerHTML = '<p>Error loading data.</p>';
  });
function calculateTotal(items) {
  console.log("Calculating total for items...", items);
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}
