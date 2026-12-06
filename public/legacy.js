    const RESTAURANT_PHONE = "918530008437";
    const RESTAURANT_UPI = "8530008437@ybl";

    const MENU_DATA = [
      // 1. Signature Dum Biryani
      { id: 1, name: "Chicken Dum Biryani - Handi", category: "biryani", type: "nonveg", price: 130, desc: "Aged basmati rice, tender chicken marinated overnight, slow-cooked on coal dum with pure desi ghee.", portion: "350g / 3 pcs" },
      { id: 2, name: "Chicken Dum Biryani - Half", category: "biryani", type: "nonveg", price: 100, desc: "Single serving of authentic coal dum-cooked chicken biryani.", portion: "250g / 2 pcs" },
      { id: 3, name: "Chicken Dum Biryani - Jumbo", category: "biryani", type: "nonveg", price: 150, desc: "Hearty serving with extra chicken pieces for a rich appetite.", portion: "450g / 4 pcs" },
      { id: 4, name: "Deshi Tupatli Pure Ghee Chicken Biryani", category: "biryani", type: "nonveg", price: 160, desc: "Authentic chicken dum biryani richly finished with pure 100% cow desi ghee.", portion: "350g / 3 pcs" },
      { id: 5, name: "Mutton Dum Biryani - Handi", category: "biryani", type: "nonveg", price: 249, desc: "Tender succulently spiced mutton, long-grain basmati, sealed with atta dough.", portion: "350g / 5 pcs" },
      { id: 6, name: "Mutton Dum Biryani - Half", category: "biryani", type: "nonveg", price: 200, desc: "Smaller portion of our royal mutton dum biryani.", portion: "250g / 3 pcs" },
      { id: 7, name: "Veg Dum Biryani - Handi", category: "biryani", type: "veg", price: 120, desc: "Basmati rice, garden vegetables, and aromatic spices cooked in sealed dum.", portion: "350g" },
      { id: 8, name: "Veg Dum Biryani - Half", category: "biryani", type: "veg", price: 100, desc: "Single serving of authentic vegetable dum biryani.", portion: "250g" },
      { id: 9, name: "Tupatli Veg Biryani", category: "biryani", type: "veg", price: 140, desc: "Veg dum biryani enriched with pure desi ghee and roasted cashews.", portion: "350g" },

      // 2. Value Combos
      { id: 10, name: "Student Express Lunch Box", category: "combos", type: "nonveg", price: 99, desc: "Chicken dum biryani with 2 chicken pcs + fresh raita & spicy gravy.", portion: "450g / 2 pcs" },
      { id: 11, name: "Butter Chicken & Tandoori Roti Meal", category: "combos", type: "nonveg", price: 169, desc: "Creamy butter chicken + 2 hot tandoori roti + jeera rice.", portion: "500g" },
      { id: 12, name: "Chicken Tikka Masala Meal Box", category: "combos", type: "nonveg", price: 169, desc: "Chicken tikka masala gravy + 2 tandoori roti + steamed rice.", portion: "500g" },
      { id: 13, name: "Biryani & Tandoori Chicken Royal Meal", category: "combos", type: "nonveg", price: 179, desc: "Chicken dum biryani paired with 1 smoky tandoori chicken piece.", portion: "500g / 3 pcs" },
      { id: 14, name: "Biryani & Chicken Tikka Duo Meal", category: "combos", type: "nonveg", price: 189, desc: "Chicken dum biryani served with 3 pieces of grilled chicken tikka.", portion: "500g / 5 pcs" },
      { id: 15, name: "Biryani & Chicken 65 Starter Meal", category: "combos", type: "nonveg", price: 169, desc: "Chicken biryani + 4 crunchy chicken 65 bites + raita.", portion: "500g / 6 pcs" },
      { id: 16, name: "Biryani & Chicken Lollypop Duo", category: "combos", type: "nonveg", price: 189, desc: "Chicken biryani + 2 crispy spiced chicken lollypops.", portion: "500g / 4 pcs" },
      { id: 17, name: "Gym & Student Protein Meal", category: "combos", type: "egg", price: 129, desc: "High protein meal: 2 chicken pcs + 2 boiled eggs + fragrant biryani rice.", portion: "450g / 2 eggs" },
      { id: 18, name: "Special Mixed Veg Mini Combo", category: "combos", type: "veg", price: 99, desc: "Fresh seasonal mixed veg sabzi + 2 roti + jeera rice.", portion: "450g" },
      { id: 19, name: "Paneer 65 & Veg Biryani Combo", category: "combos", type: "veg", price: 159, desc: "4 crispy paneer 65 cubes + veg dum biryani + cooling raita.", portion: "500g" },

      // 3. Mega Buckets
      { id: 20, name: "1 KG Mega Chicken Bucket", category: "buckets", type: "nonveg", price: 749, desc: "Full family feast: 20 tender chicken pieces + 1 kg fragrant dum biryani rice.", portion: "2.0 kg" },
      { id: 21, name: "1 KG Mega Bucket Combo", category: "buckets", type: "nonveg", price: 799, desc: "Mega chicken bucket + 2 cold drinks + gravy & raita bowls.", portion: "2.0 kg + drinks" },
      { id: 22, name: "Duo Friendship Platter", category: "buckets", type: "nonveg", price: 499, desc: "2 biryani handis + 6 chicken 65 pieces + 2 cold drinks.", portion: "1.1 kg + drinks" },
      { id: 23, name: "Trio Party Bucket", category: "buckets", type: "nonveg", price: 649, desc: "Jumbo biryani + 6 crispy lollypops + 3 chilled drinks.", portion: "1.4 kg + drinks" },
      { id: 24, name: "1 KG Royal Mutton Feast Bucket", category: "buckets", type: "nonveg", price: 1249, desc: "15-16 tender mutton pieces + royal mutton dum biryani for the family.", portion: "1.5 kg + drinks" },

      // 4. Starters & Tandoor
      { id: 25, name: "Tandoori Chicken (Full)", category: "starters", type: "nonveg", price: 240, desc: "Whole chicken marinated in hung curd and red spices, char-grilled.", portion: "Full (4 pcs)" },
      { id: 26, name: "Tandoori Chicken (Half)", category: "starters", type: "nonveg", price: 130, desc: "Charcoal grilled half tandoori chicken with mint chutney.", portion: "Half (2 pcs)" },
      { id: 27, name: "Chicken Tikka Dry (Full)", category: "starters", type: "nonveg", price: 180, desc: "Succulent boneless chicken chunks char-grilled in tandoor.", portion: "6 pcs" },
      { id: 28, name: "Chicken 65 (Full)", category: "starters", type: "nonveg", price: 170, desc: "Crispy fried chicken bites tempered with curry leaves and mustard seeds.", portion: "Full Plate" },
      { id: 29, name: "Chicken Lollypop (Full)", category: "starters", type: "nonveg", price: 200, desc: "Crispy coated chicken winglets served with Schezwan dip.", portion: "6 pcs" },
      { id: 30, name: "Chicken Chilli", category: "starters", type: "nonveg", price: 220, desc: "Tender chicken tossed with capsicum, onions, and spicy soya glaze.", portion: "Full Plate" },
      { id: 31, name: "Chicken Fry", category: "starters", type: "nonveg", price: 170, desc: "House special shallow-fried chicken with crushed roasted spices.", portion: "Full Plate" },
      { id: 32, name: "Mutton Fry Sukka", category: "starters", type: "nonveg", price: 250, desc: "Dry tender mutton roasted in coconut and Marathwada masala.", portion: "Full Plate" },
      { id: 33, name: "Paneer 65 Crispy", category: "starters", type: "veg", price: 140, desc: "Fresh cottage cheese cubes fried crispy with South Indian tempering.", portion: "Full Plate" },
      { id: 34, name: "Paneer Chilli", category: "starters", type: "veg", price: 200, desc: "Paneer cubes tossed with green chillies, peppers, and garlic.", portion: "Full Plate" },
      { id: 35, name: "Gobi 65 Crispy", category: "starters", type: "veg", price: 160, desc: "Crispy fried spiced cauliflower florets.", portion: "Full Plate" },
      { id: 36, name: "Masala Papad", category: "starters", type: "veg", price: 40, desc: "Roasted urad papad topped with chopped onions, tomatoes, and chaat masala.", portion: "1 pc" },

      // 5. Thalis
      { id: 37, name: "DWS Chicken Thali", category: "thalis", type: "nonveg", price: 199, desc: "Chicken curry, fragrant rice, 2 tandoori rotis, kat rassa, raita, salad.", portion: "650g" },
      { id: 38, name: "DWS Mutton Thali", category: "thalis", type: "nonveg", price: 349, desc: "Mutton curry, mutton sukka, 2 rotis, rice, tambda-style rassa, raita.", portion: "650g" },
      { id: 39, name: "DWS Anda Thali", category: "thalis", type: "egg", price: 180, desc: "2 egg curry, aromatic rice, 2 rotis, extra gravy, onion salad.", portion: "600g / 2 eggs" },
      { id: 40, name: "Chicken Mini Thali", category: "thalis", type: "nonveg", price: 130, desc: "Compact chicken curry meal with 2 rotis and steamed rice.", portion: "450g" },
      { id: 41, name: "Mutton Mini Thali", category: "thalis", type: "nonveg", price: 249, desc: "Compact tender mutton meal with 2 rotis and rice.", portion: "450g" },
      { id: 42, name: "Anda Mini Thali", category: "thalis", type: "egg", price: 120, desc: "Egg masala gravy with 2 tandoori rotis and rice.", portion: "430g / 2 eggs" },
      { id: 43, name: "DWS Paneer Thali", category: "thalis", type: "veg", price: 180, desc: "Paneer masala, dal fry, jeera rice, 2 rotis, papad, and raita.", portion: "600g" },
      { id: 44, name: "DWS Special Veg Thali", category: "thalis", type: "veg", price: 160, desc: "Mixed veg sabzi, dal tadka, rice, 2 tandoori rotis, salad.", portion: "600g" },
      { id: 45, name: "Paneer Mini Thali", category: "thalis", type: "veg", price: 130, desc: "Paneer sabzi with 2 rotis and steamed rice.", portion: "430g" },
      { id: 46, name: "Shev Bhaji Mini Thali", category: "thalis", type: "veg", price: 120, desc: "Spicy Kolhapuri shev bhaji with 2 tandoori rotis and rice.", portion: "430g" },

      // 6. Main Course Gravies
      { id: 47, name: "Butter Chicken (Boneless)", category: "main", type: "nonveg", price: 190, desc: "Tender boneless chicken in creamy tomato butter gravy.", portion: "300g" },
      { id: 48, name: "Chicken Tikka Masala", category: "main", type: "nonveg", price: 190, desc: "Charcoal grilled tikka pieces in thick aromatic masala.", portion: "300g" },
      { id: 49, name: "Chicken Masala (6 Pcs)", category: "main", type: "nonveg", price: 180, desc: "Traditional home-style chicken masala with 6 pieces.", portion: "350g / 6 pcs" },
      { id: 50, name: "Chicken Curry (6 Pcs)", category: "main", type: "nonveg", price: 150, desc: "Classic light spiced everyday chicken curry.", portion: "350g / 6 pcs" },
      { id: 51, name: "Chicken Kadhai (6 Pcs)", category: "main", type: "nonveg", price: 220, desc: "Chicken tossed in fresh ground coriander & capsicum gravy.", portion: "350g / 6 pcs" },
      { id: 52, name: "Mutton Masala (5 Pcs)", category: "main", type: "nonveg", price: 270, desc: "Tender slow-cooked mutton in rich Marathwada masala.", portion: "350g / 5 pcs" },
      { id: 53, name: "Mutton Curry (5 Pcs)", category: "main", type: "nonveg", price: 250, desc: "Homestyle tender mutton curry with aromatic spices.", portion: "350g / 5 pcs" },
      { id: 54, name: "Paneer Masala (7 Pcs)", category: "main", type: "veg", price: 199, desc: "Soft cottage cheese cubes in rich onion-tomato gravy.", portion: "300g / 7 pcs" },
      { id: 55, name: "Kolhapuri Shev Bhaji", category: "main", type: "veg", price: 130, desc: "Authentic spicy red rassa topped with crispy shev.", portion: "300g" },

      // 7. Roti, Rice & Beverages
      { id: 56, name: "Tandoori Roti - Plain", category: "sides", type: "veg", price: 10, desc: "Crisp and soft clay-oven baked whole wheat roti.", portion: "1 pc" },
      { id: 57, name: "Tandoori Roti - Butter", category: "sides", type: "veg", price: 15, desc: "Clay-oven baked roti glazed with fresh butter.", portion: "1 pc" },
      { id: 58, name: "Steamed Basmati Rice", category: "sides", type: "veg", price: 80, desc: "Fragrant steamed royal long-grain basmati.", portion: "Full 300g" },
      { id: 59, name: "Jeera Rice", category: "sides", type: "veg", price: 100, desc: "Basmati rice tempered with cow ghee and roasted cumin.", portion: "Full 300g" },
      { id: 60, name: "Special Masala Taak", category: "sides", type: "veg", price: 20, desc: "Chilled fresh buttermilk spiced with roasted jeera & fresh mint.", portion: "250ml" }
    ];

    let cart = {};
    let currentCategory = 'all';
    let currentDiet = 'all';
    let searchQuery = '';
    let trackingInterval = null;

    function renderMenu() {
      const container = document.getElementById('menuContainer');
      const filtered = MENU_DATA.filter(item => {
        const matchesCategory = (currentCategory === 'all' || item.category === currentCategory);
        const matchesDiet = (currentDiet === 'all' || item.type === currentDiet);
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.desc.toLowerCase().includes(searchQuery.toLowerCase()) || (window.localMenuName?.(item) || '').includes(searchQuery);
        return matchesCategory && matchesDiet && matchesSearch;
      });

      if (filtered.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding: 40px; color:#888;">No dishes match your selection.</div>';
        return;
      }

      container.innerHTML = filtered.map(item => {
        const qty = cart[item.id] || 0;
        const badgeClass = item.type === 'veg' ? 'badge-veg' : (item.type === 'egg' ? 'badge-egg' : 'badge-nonveg');
        return `
          <div class="menu-item-card">
            <div class="item-info">
              <span class="badge-icon ${badgeClass}"></span>
              <div class="item-title">${item.name}</div>
              <div class="item-price">₹${item.price}</div>
              <div class="item-desc">${item.desc}</div>
              <div class="item-meta">
                <i class="fa-solid fa-weight-hanging" style="font-size:0.65rem;"></i>
                <span>${item.portion}</span>
              </div>
            </div>
            <div class="item-action">
              ${qty === 0 ? `
                <button class="add-btn" onclick="updateQty(${item.id}, 1)">ADD +</button>
              ` : `
                <div class="qty-stepper">
                  <button onclick="updateQty(${item.id}, -1)">−</button>
                  <span>${qty}</span>
                  <button onclick="updateQty(${item.id}, 1)">+</button>
                </div>
              `}
            </div>
          </div>
        `;
      }).join('');
    }

    function updateQty(id, delta) {
      const current = cart[id] || 0;
      const next = current + delta;
      if (next <= 0) delete cart[id];
      else cart[id] = next;

      renderMenu();
      updateCartBar();
      renderCartModal();
    }

    function calculateTotals() {
      let subtotal = 0;
      let count = 0;
      for (const [id, qty] of Object.entries(cart)) {
        const item = MENU_DATA.find(i => i.id == id);
        if (item) {
          subtotal += item.price * qty;
          count += qty;
        }
      }
      const deliveryCharge = (subtotal > 0 && subtotal < 500) ? 50 : 0;
      const grandTotal = subtotal + deliveryCharge;
      return { subtotal, deliveryCharge, grandTotal, count };
    }

    function updateCartBar() {
      const { subtotal, count } = calculateTotals();
      const cartBar = document.getElementById('cartBar');
      if (count > 0) {
        cartBar.style.display = 'flex';
        document.getElementById('cartCount').innerText = count;
        document.getElementById('cartSubtotal').innerText = subtotal;
        const hint = document.getElementById('cartDeliveryHint');
        if (subtotal >= 500) {
          hint.innerText = "FREE Delivery within our 7 km service area!";
        } else {
          hint.innerText = `Add ₹${500 - subtotal} more for FREE Delivery (₹50 charged)`;
        }
      } else {
        cartBar.style.display = 'none';
      }
    }

    function renderCartModal() {
      const { subtotal, deliveryCharge, grandTotal, count } = calculateTotals();
      const listContainer = document.getElementById('cartItemsList');
      const deliveryHint = document.getElementById('deliveryHintText');
      const deliveryRuleText = document.getElementById('deliveryRuleText');
      
      if (count === 0) {
        listContainer.innerHTML = '<p style="text-align:center; padding: 25px; color:#888;">Your cart is empty. Add your favorite Dum Biryani!</p>';
      } else {
        listContainer.innerHTML = Object.entries(cart).map(([id, qty]) => {
          const item = MENU_DATA.find(i => i.id == id);
          return `
            <div class="cart-item-row">
              <div style="flex:1;">
                <div style="font-weight:700; font-size:0.9rem; color:#fff;">${item.name}</div>
                <div style="font-size:0.78rem; color:var(--text-muted);">₹${item.price} × ${qty} = ₹${item.price * qty}</div>
              </div>
              <div class="qty-stepper" style="height: 30px; width: 78px;">
                <button onclick="updateQty(${item.id}, -1)">−</button>
                <span>${qty}</span>
                <button onclick="updateQty(${item.id}, 1)">+</button>
              </div>
            </div>
          `;
        }).join('');
      }

      document.getElementById('billSubtotal').innerText = subtotal;
      document.getElementById('billDelivery').innerText = deliveryCharge;
      document.getElementById('billGrandTotal').innerText = grandTotal;

      if (subtotal >= 500) {
        deliveryRuleText.innerText = "FREE Delivery";
        deliveryHint.innerHTML = '<strong>Unlocked!</strong> You qualify for 100% FREE Home Delivery!';
      } else {
        deliveryRuleText.innerText = "₹50 (Below ₹500)";
        deliveryHint.innerHTML = `Add ₹${500 - subtotal} more to get <strong>FREE Delivery</strong> in Latur!`;
      }

      updateUPIGateway(grandTotal);
    }

    function togglePaymentUI() {
      const method = document.querySelector('input[name="payMethod"]:checked').value;
      const upiBox = document.getElementById('upiBox');
      upiBox.style.display = (method === 'UPI') ? 'block' : 'none';
    }

    function updateUPIGateway(amount) {
      if (amount <= 0) return;
      const upiLink = `upi://pay?pa=${RESTAURANT_UPI}&pn=Dine%20With%20Suri&am=${amount}&cu=INR&tn=DumBiryaniOrder`;
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}`;
      
      document.getElementById('upiQrCode').src = qrUrl;
      document.getElementById('upiPayLink').href = upiLink;
    }

    function submitReservation() {
      const name = document.getElementById('resName').value.trim();
      const phone = document.getElementById('resPhone').value.trim();
      const guests = document.getElementById('resGuests').value;
      const dt = document.getElementById('resDateTime').value;
      const notes = document.getElementById('resNotes').value.trim();

      if (!name || !phone || !dt) {
        alert("Please enter guest name, WhatsApp number, and date/time.");
        return;
      }

      const waMessage = `*NEW TABLE RESERVATION - DINE WITH SURI*
─────────────────────
• Guest Name: ${name}
• Contact: ${phone}
• Party Size: ${guests}
• Date & Time: ${dt}
• Preferences: ${notes ? notes : 'None'}
─────────────────────
Kindly reserve a table for us beside COCSIT College, Latur!`;

      closeModal('reserveModal');
      const waURL = `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(waMessage)}`;
      window.open(waURL, '_blank');
    }

    function filterCategory(cat, btn) {
      currentCategory = cat;
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu();
    }

    function filterDiet(diet, btn) {
      currentDiet = diet;
      document.querySelectorAll('.diet-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu();
    }

    function handleSearch() {
      searchQuery = document.getElementById('searchInput').value;
      renderMenu();
    }

    function openCartModal() {
      renderCartModal();
      document.getElementById('cartModal').style.display = 'flex';
    }

    function openReservationModal() {
      document.getElementById('reserveModal').style.display = 'flex';
    }

    function closeModal(id) {
      document.getElementById(id).style.display = 'none';
      if (trackingInterval) clearInterval(trackingInterval);
    }

    // Initialize Menu
    renderMenu();
