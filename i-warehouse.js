fetch('i-warehouse.json')
  .then(res => res.json())
  .then(data => {
    const THUMBS = document.getElementById('thumbs');
    const VIEWER = document.getElementById('viewer');
    const INVENTORY_VALUE = document.getElementById('inventoryValue');

    let thumbsHTML = '';
    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      thumbsHTML += `
        <a href="#device-${item.id}" class="left-image">
          <img src="${item.image}" alt="device ${item.id}">
          <h2>${item.name}</h2>
        </a>
      `;
    }
    THUMBS.innerHTML = thumbsHTML;

    let viewerHTML = '';
    let total = 0;

    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      const value = Number(item.price) * Number(item.quantity);
      total += value;
      const tags = item.tags.join(', ');
      const createdAt = new Date(item.createdAt).toLocaleDateString();

      viewerHTML += `
        <div id="device-${item.id}" class="device1-info ${i === 0 ? 'default-show' : ''}">
          <div class="device-top">
            <img src="${item.image}" alt="device ${item.id}">

            <div class="device-fields">
              <h2>${item.name}</h2>
              <p><strong>ID:</strong> ${item.id}</p>
              <p><strong>Tags:</strong> ${tags}</p>
              <p><strong>Quantity:</strong> ${item.quantity}</p>
              <p><strong>Price:</strong> $${Number(item.price).toFixed(2)}</p>
              <p><strong>Created At:</strong> ${createdAt}</p>
            </div>
          </div>

          <div class="device-description" dir="rtl">
            <h3>الوصف</h3>
            <p>${item.description || 'لا يوجد وصف متاح.'}</p>
          </div>
        </div>
      `;
    }

    VIEWER.innerHTML = viewerHTML;
    INVENTORY_VALUE.textContent = `Total inventory value: $${total.toFixed(2)}`;
  })
  .catch(err => {
    console.error(err);
    document.getElementById('thumbs').innerHTML = '<p>Error loading data.</p>';
  });