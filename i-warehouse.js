    fetch('i-warehouse.json')
      .then(res => res.json())
      .then(data => {
        const moo = document.getElementById('moo');
        const mo = document.getElementById('mo');
        thumbs.innerHTML = data.map((item, index) => `
         <a href="#device-${item.id}" class="left-image">
          <img src="${item.image}" alt="device ${item.id}">
          <h2>${item.name ?? `Device ${index + 1}`}</h2>
          </a>
        `).join('');
        viewer.innerHTML = data.map((item, index) => `
        <div id="device-${item.id}" class="device1-info ${index === 0 ? 'default-show' : ''}">
            <img src="${item.image}" alt="device ${item.id}"
         <h2>${item.name ?? `Device ${index + 1}`}</h2>
          </div>
        `).join('');
      });