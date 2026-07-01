/* ==========================================================================
   MAD MONKEY STREETWEAR - WEBSITE LEVELS PREVIEW JS
   Handles dynamic switching, carousel, forms, search, chatbot & premium UX
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. TIER SWITCHER ENGINE
  // ==========================================
  const levelsPanel = document.getElementById('levels-switcher');
  const panelToggle = document.getElementById('panel-toggle');
  const mobileExpandBtn = document.getElementById('mobile-expand-switcher');
  const tierCards = document.querySelectorAll('.tier-card');
  const radioInputs = document.querySelectorAll('input[name="website-tier"]');
  const modeText = document.querySelector('.mode-indicator .indicator-text');
  const mobileDockText = document.querySelector('.mobile-switcher-dock .active-badge');
  const body = document.body;

  // Toggle switcher sidebar (desktop)
  panelToggle.addEventListener('click', () => {
    levelsPanel.classList.toggle('collapsed');
  });

  // Toggle switcher drawer (mobile)
  mobileExpandBtn.addEventListener('click', () => {
    levelsPanel.classList.toggle('collapsed');
    if (levelsPanel.classList.contains('collapsed')) {
      mobileExpandBtn.textContent = 'Change Level (1/2/3)';
    } else {
      mobileExpandBtn.textContent = 'Close Switcher ×';
    }
  });

  // Handle tier selection
  const switchWebsiteTier = (tierName) => {
    // 1. Remove old classes and add current
    body.classList.remove('tier-basic', 'tier-medium', 'tier-max');
    body.classList.add(`tier-${tierName}`);

    // 2. Update panel card active highlights
    tierCards.forEach(card => {
      if (card.dataset.tier === tierName) {
        card.classList.add('active');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;

        const badge = card.querySelector('.view-badge');
        if (badge) {
          badge.textContent = 'CURRENT VIEW';
          badge.classList.add('active');
        }
      } else {
        card.classList.remove('active');
        const badge = card.querySelector('.view-badge');
        if (badge) {
          badge.textContent = 'PREVIEW';
          badge.classList.remove('active');
        }
      }
    });

    // 3. Update headers/badge content
    const capitalizedName = tierName.charAt(0).toUpperCase() + tierName.slice(1);
    modeText.textContent = `${capitalizedName} Tier Active`;
    mobileDockText.textContent = `${capitalizedName} View`;

    // 4. Custom cursor visibility configuration
    const cursor = document.getElementById('custom-cursor');
    if (tierName === 'max') {
      if (cursor) cursor.style.display = 'flex';
    } else {
      if (cursor) cursor.style.display = 'none';
      body.style.cursor = 'default';
    }
  };

  // Switch tier on card click
  tierCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't double trigger if radio was target
      if (e.target.tagName === 'INPUT') return;
      const tier = card.dataset.tier;
      switchWebsiteTier(tier);
    });
  });

  // Switch tier on radio change
  radioInputs.forEach(input => {
    input.addEventListener('change', () => {
      switchWebsiteTier(input.value);
    });
  });


  // ==========================================
  // 2. HERO CAROUSEL (TIER 2)
  // ==========================================
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  let currentSlide = 0;
  let carouselInterval;

  const showSlide = (n) => {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  const startCarousel = () => {
    stopCarousel();
    carouselInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 4500);
  };

  const stopCarousel = () => {
    if (carouselInterval) clearInterval(carouselInterval);
  };

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startCarousel(); // Reset timer
    });
  });

  // Initialize carousel auto-rotation
  startCarousel();


  // ==========================================
  // 3. ENQUIRY STEP FORM SYSTEM (TIER 2)
  // ==========================================
  const form = document.getElementById('enquiry-form');
  const steps = document.querySelectorAll('.form-step');
  const nextBtns = document.querySelectorAll('.next-step');
  const prevBtns = document.querySelectorAll('.prev-step');

  const validateStep = (stepElement) => {
    const inputs = stepElement.querySelectorAll('input[required], textarea[required]');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        valid = false;
        input.style.borderColor = 'var(--primary-red)';
      } else {
        input.style.borderColor = 'var(--neutral-700)';
      }
    });
    return valid;
  };

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentStepEl = btn.closest('.form-step');
      const currentStepNum = parseInt(currentStepEl.dataset.step);
      
      if (validateStep(currentStepEl)) {
        currentStepEl.classList.remove('active');
        const nextStepEl = document.querySelector(`.form-step[data-step="${currentStepNum + 1}"]`);
        if (nextStepEl) nextStepEl.classList.add('active');
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentStepEl = btn.closest('.form-step');
      const currentStepNum = parseInt(currentStepEl.dataset.step);
      
      currentStepEl.classList.remove('active');
      const prevStepEl = document.querySelector(`.form-step[data-step="${currentStepNum - 1}"]`);
      if (prevStepEl) prevStepEl.classList.add('active');
    });
  });

  // Enquiry Submission (Handoff to WhatsApp)
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('enquiry-name').value;
      const phone = document.getElementById('enquiry-phone').value;
      const product = document.getElementById('enquiry-product').value;
      const size = document.getElementById('enquiry-size').value;
      const qty = document.getElementById('enquiry-qty').value;
      const city = document.getElementById('enquiry-city').value;
      const address = document.getElementById('enquiry-address').value;

      // Compile Message Body
      const message = `Hello Mad Monkey Team! 🐒 I would like to place an order enquiry:
----------------------------------
🛍️ *Item:* ${product}
📏 *Size:* ${size}
🔢 *Quantity:* ${qty}
👤 *Name:* ${name}
📞 *WhatsApp:* ${phone}
📍 *Shipping City:* ${city}
🏠 *Full Address:* ${address}
----------------------------------
Please confirm stock availability and share payment link!`;

      // Open WhatsApp web or App
      const encodedMsg = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/919110598995?text=${encodedMsg}`;
      window.open(whatsappURL, '_blank');
      
      // Reset form and go back to step 1
      alert('Order Compiled! Redirecting to WhatsApp to complete enquiry...');
      form.reset();
      steps.forEach(step => step.classList.remove('active'));
      document.querySelector('.form-step[data-step="1"]').classList.add('active');
    });
  }


  // ==========================================
  // 4. LIVE SEARCH & FILTER CATALOG (TIER 3)
  // ==========================================
  const catalogProducts = [
    {
      id: 1,
      name: '"Na Saav Nen Sasta" Tee',
      category: 'clothing',
      tag: 'quotes',
      actor: 'prabhas',
      price: '₹999',
      image: 'assets/tshirt.png',
      desc: 'Oversized black graphic tee featuring the iconic dialogue in bold red typography.'
    },
    {
      id: 2,
      name: '"Boss-Chiru" Heavy Hoodie',
      category: 'clothing',
      tag: 'actor',
      actor: 'chiru',
      price: '₹1,999',
      image: 'assets/hoodie.png',
      desc: 'Deep red comfort hoodie featuring premium cinema graphic celebrating Megastar.'
    },
    {
      id: 3,
      name: '"Darling-Prabhas" Graphic Tee',
      category: 'clothing',
      tag: 'actor',
      actor: 'prabhas',
      price: '₹999',
      image: 'assets/tshirt.png',
      desc: 'Crisp white graphic tee celebrating the styling & swag of Prabhas.'
    },
    {
      id: 4,
      name: 'Typography Mobile Cases',
      category: 'accessories',
      tag: 'quotes',
      actor: 'none',
      price: '₹399',
      image: 'assets/accessory.png',
      desc: 'Hard-case shells with viral colloquial memes and Telugu pop quotes.'
    },
    {
      id: 5,
      name: '"Na Saav Nen Sasta" Hoodie',
      category: 'clothing',
      tag: 'quotes',
      actor: 'none',
      price: '₹1,999',
      image: 'assets/hoodie.png',
      desc: 'Cozy red drop-shoulder winter wear featuring premium typographic details.'
    },
    {
      id: 6,
      name: 'Monkey Mascot Face Mask',
      category: 'accessories',
      tag: 'none',
      actor: 'none',
      price: '₹199',
      image: 'assets/accessory.png',
      desc: 'Adjustable, triple-layered protective face cover featuring our red monkey insignia.'
    }
  ];

  const discoveryGrid = document.getElementById('discovery-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('product-search');

  const renderProducts = (productsList) => {
    if (!discoveryGrid) return;
    discoveryGrid.innerHTML = '';
    
    if (productsList.length === 0) {
      discoveryGrid.innerHTML = `
        <div class="grid-span-all center-align" style="grid-column: 1 / -1; padding: 48px 0;">
          <p>No drops matched your search. Try searching "Chiru" or "Prabhas"!</p>
        </div>
      `;
      return;
    }

    productsList.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'product-card-premium';
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${prod.image}" alt="${prod.name}">
          <span class="badge red-badge">${prod.category.toUpperCase()}</span>
        </div>
        <div class="card-details">
          <span class="card-cat">${prod.tag.replace('none', '').toUpperCase()}</span>
          <h3>${prod.name}</h3>
          <p>${prod.desc}</p>
          <div class="card-footer">
            <span class="price">${prod.price}</span>
            <a href="https://wa.me/919110598995?text=Hi%20Mad%20Monkey!%20I'm%20interested%20in%20${encodeURIComponent(prod.name)}" target="_blank" class="btn-icon-enquire"><span class="btn-text">Order Now</span> &rarr;</a>
          </div>
        </div>
      `;
      
      // Cursor hover tracking on elements inside card
      card.addEventListener('mouseenter', () => {
        const cursor = document.getElementById('custom-cursor');
        if (cursor && body.classList.contains('tier-max')) {
          cursor.classList.add('active');
        }
      });
      card.addEventListener('mouseleave', () => {
        const cursor = document.getElementById('custom-cursor');
        if (cursor) cursor.classList.remove('active');
      });

      discoveryGrid.appendChild(card);
    });
  };

  // Trigger initial product render
  renderProducts(catalogProducts);

  // Search filter handler
  const filterCatalog = () => {
    const query = searchInput.value.toLowerCase().trim();
    const activeBtn = document.querySelector('.filter-btn.active');
    const activeCategory = activeBtn ? activeBtn.dataset.filter : 'all';

    let filtered = catalogProducts;

    // Apply category filter
    if (activeCategory !== 'all') {
      if (activeCategory === 'actor' || activeCategory === 'quotes') {
        filtered = filtered.filter(p => p.tag === activeCategory);
      } else {
        filtered = filtered.filter(p => p.category === activeCategory);
      }
    }

    // Apply search query filter
    if (query) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.desc.toLowerCase().includes(query) ||
        p.actor.toLowerCase().includes(query) ||
        p.tag.toLowerCase().includes(query)
      );
    }

    renderProducts(filtered);
  };

  // Add event listeners to filter buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterCatalog();
    });
  });

  // Add event listener to search input
  if (searchInput) {
    searchInput.addEventListener('input', filterCatalog);
  }


  // ==========================================
  // 5. AUTOMATED CHATBOT SIMULATION (TIER 3)
  // ==========================================
  const chatMessages = document.getElementById('chatbot-messages');
  const chatForm = document.getElementById('chat-input-form');
  const chatInput = document.getElementById('chat-user-message');
  const suggestBtns = document.querySelectorAll('.suggest-btn');

  // Predefined chatbot answers database
  const chatbotReplies = {
    sizes: `📐 <b>Sizing Guide:</b><br>
    Our oversized t-shirts run slightly larger for a comfortable street fit:<br>
    • <b>S:</b> Chest 38", Length 27"<br>
    • <b>M:</b> Chest 40", Length 28"<br>
    • <b>L:</b> Chest 42", Length 29"<br>
    • <b>XL:</b> Chest 44", Length 30"<br>
    • <b>XXL:</b> Chest 46", Length 31"<br>
    We suggest ordering your normal size for oversized look or one size down for a standard fit.`,
    
    order: `📲 <b>How to Order:</b><br>
    1. Scroll up and select Medium tier to use our step-by-step enquiry form.<br>
    2. Or simply click 'Order' on any product.<br>
    3. It will compile your cart details and hand you off directly to our support agent at WhatsApp <b>+91 9110598995</b> between 10:00 AM and 6:00 PM for easy checkout!`,
    
    hours: `⏰ <b>Support Hours:</b><br>
    Our customer support desk is online from <b>10:00 AM to 6:00 PM IST</b> daily.<br>
    Outside these hours, our chatbot handles enquiries. You can compile your checkout list using our site forms, and it will be processed first thing in the morning!`,

    default: `🐒 <b>Monkey Bot:</b><br>
    Thanks for writing in! Our human team is offline outside our standard support hours (10 AM - 6 PM IST).<br>
    To book or reserve graphic apparel, please fill out the Enquiry form in the Medium view or click 'Order' on a catalog product. Your request will be queued in our system!`
  };

  const addMessage = (sender, text) => {
    if (!chatMessages) return;
    const msgElement = document.createElement('div');
    msgElement.className = `message ${sender}`;
    msgElement.innerHTML = `<p>${text}</p>`;
    chatMessages.appendChild(msgElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const simulateBotReply = (userQuery) => {
    // Show typing bubble
    const typingBubble = document.createElement('div');
    typingBubble.className = 'message bot system-typing';
    typingBubble.innerHTML = '<p>Monkey is typing...</p>';
    chatMessages.appendChild(typingBubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      // Remove typing bubble
      typingBubble.remove();

      const normalizedQuery = userQuery.toLowerCase();
      let replyText = chatbotReplies.default;

      if (normalizedQuery.includes('size') || normalizedQuery.includes('fit') || normalizedQuery.includes('guide')) {
        replyText = chatbotReplies.sizes;
      } else if (normalizedQuery.includes('order') || normalizedQuery.includes('whatsapp') || normalizedQuery.includes('buy')) {
        replyText = chatbotReplies.order;
      } else if (normalizedQuery.includes('open') || normalizedQuery.includes('hours') || normalizedQuery.includes('time')) {
        replyText = chatbotReplies.hours;
      }

      addMessage('bot', replyText);
    }, 1000);
  };

  // Form submission logic
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const messageText = chatInput.value.trim();
      if (!messageText) return;

      addMessage('user', messageText);
      chatInput.value = '';

      simulateBotReply(messageText);
    });
  }

  // Handle suggestion bubble clicks
  suggestBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.textContent;
      addMessage('user', text);
      simulateBotReply(text);
    });
  });


  // ==========================================
  // 6. PREMIUM UX EFFECTS (TIER 3)
  // ==========================================
  const cursor = document.getElementById('custom-cursor');

  // Custom cursor movement
  document.addEventListener('mousemove', (e) => {
    if (cursor && body.classList.contains('tier-max')) {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    }
  });

  // Track interactive hover state for scaling custom cursor
  const addHoverEffects = () => {
    const hoverables = document.querySelectorAll('a, button, input, select, textarea, .tier-card, .suggest-btn, .filter-btn');
    hoverables.forEach(elem => {
      elem.addEventListener('mouseenter', () => {
        if (cursor && body.classList.contains('tier-max')) {
          cursor.classList.add('active');
        }
      });
      elem.addEventListener('mouseleave', () => {
        if (cursor) {
          cursor.classList.remove('active');
        }
      });
    });
  };

  addHoverEffects();

  // ==========================================
  // SHOWROOM CAROUSEL ROTATOR (ROTATE THE FIT) (TIER 3)
  // ==========================================
  const showroomProducts = [
    {
      category: "TEES",
      title: "Na Saav Nen Sasta T-Shirt",
      price: "₹999",
      whatsappText: "Hi! I'm interested in Na Saav Nen Sasta T-Shirt"
    },
    {
      category: "PANTS",
      title: "Washed Grey Denim Pants",
      price: "₹4,499",
      whatsappText: "Hi! I'm interested in Washed Grey Denim Pants"
    },
    {
      category: "HOODIES",
      title: "Boss-Chiru Swag Hoodie",
      price: "₹1,999",
      whatsappText: "Hi! I'm interested in Boss-Chiru Swag Hoodie"
    }
  ];

  let activeShowroomIdx = 1; // Start with center item (Denim Pants)
  const showroomItems = document.querySelectorAll('.showroom-item');
  const showroomPrev = document.getElementById('showroom-prev');
  const showroomNext = document.getElementById('showroom-next');
  const showroomCat = document.getElementById('showroom-cat');
  const showroomTitle = document.getElementById('showroom-title');
  const showroomPrice = document.getElementById('showroom-price');
  const showroomCta = document.querySelector('.showroom-cta');

  const updateShowroom = (newIndex) => {
    activeShowroomIdx = (newIndex + showroomProducts.length) % showroomProducts.length;

    // Determine left, center, right indices
    const leftIdx = (activeShowroomIdx - 1 + showroomProducts.length) % showroomProducts.length;
    const centerIdx = activeShowroomIdx;
    const rightIdx = (activeShowroomIdx + 1) % showroomProducts.length;

    // Apply classes to showroom items matching their indices
    showroomItems.forEach(item => {
      const idx = parseInt(item.dataset.index);
      item.classList.remove('item-left', 'item-center', 'item-right');
      
      if (idx === centerIdx) {
        item.classList.add('item-center');
      } else if (idx === leftIdx) {
        item.classList.add('item-left');
      } else if (idx === rightIdx) {
        item.classList.add('item-right');
      }
    });

    // Update details card texts
    const prod = showroomProducts[centerIdx];
    if (showroomCat) showroomCat.textContent = prod.category;
    if (showroomTitle) showroomTitle.textContent = prod.title;
    if (showroomPrice) showroomPrice.textContent = prod.price;
    if (showroomCta) {
      showroomCta.href = `https://wa.me/919110598995?text=${encodeURIComponent(prod.whatsappText)}`;
    }
  };

  if (showroomPrev && showroomNext) {
    showroomPrev.addEventListener('click', () => {
      updateShowroom(activeShowroomIdx - 1);
    });

    showroomNext.addEventListener('click', () => {
      updateShowroom(activeShowroomIdx + 1);
    });
    
    // Wire up initial details update
    updateShowroom(activeShowroomIdx);
  }

  // Magnetic button calculations
  const magneticBtns = document.querySelectorAll('.btn-magnetic');
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      if (!body.classList.contains('tier-max')) return; // Only active in Max tier

      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - (rect.width / 2);
      const y = e.clientY - rect.top - (rect.height / 2);

      // Translate button slightly towards mouse
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      // Return to original state
      btn.style.transform = '';
    });
  });

});
