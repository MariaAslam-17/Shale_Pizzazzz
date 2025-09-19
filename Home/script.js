// ===== GLOBAL JAVASCRIPT =====
        document.addEventListener('DOMContentLoaded', function() {
            // Hide loader when page is loaded
            setTimeout(() => {
                document.getElementById('loader').style.opacity = '0';
                setTimeout(() => {
                    document.getElementById('loader').style.display = 'none';
                }, 500);
            }, 1000);

            // Mobile menu functionality
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const navLinks = document.getElementById('navLinks');

            mobileMenuBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    navLinks.classList.remove('active');
                }
            });

            // Dropdown functionality for mobile
            const dropdowns = document.querySelectorAll('.dropdown');

            dropdowns.forEach(dropdown => {
                dropdown.addEventListener('click', (e) => {
                    if (window.innerWidth <= 992) {
                        e.preventDefault();
                        dropdown.classList.toggle('active');
                    }
                });
            });

            // Cart functionality
            const cartBtn = document.getElementById('cartBtn');
            const cartDrawer = document.getElementById('cartDrawer');
            const cartOverlay = document.getElementById('cartOverlay');
            const closeCart = document.getElementById('closeCart');
            const cartItemsContainer = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            const cartCount = document.getElementById('cartCount');

let cartItemsList = JSON.parse(localStorage.getItem('cartItems')) || [];
let totalPrice = parseFloat(localStorage.getItem('cartTotal')) || 0;
            function updateCartUI() {
    cartItemsContainer.innerHTML = "";
    if (cartItemsList.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
        cartTotal.textContent = "PKR 0";
        // Save to localStorage
        localStorage.setItem('cartItems', JSON.stringify(cartItemsList));
        localStorage.setItem('cartTotal', totalPrice);
        return;
    }
    cartItemsList.forEach((item, index) => {
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <span>${item.name} - PKR ${item.price}</span>
            <button onclick="removeFromCart(${index})">✖</button>
        `;
        cartItemsContainer.appendChild(div);
    });
    cartTotal.textContent = "PKR " + totalPrice;
    
    // Save to localStorage
    localStorage.setItem('cartItems', JSON.stringify(cartItemsList));
    localStorage.setItem('cartTotal', totalPrice);
}
// Checkout functionality
const checkoutBtn = document.querySelector('.checkout-btn');
const checkoutPopup = document.getElementById('checkoutPopup');
const closeCheckoutPopup = document.getElementById('closeCheckoutPopup');
const checkoutConfirm = document.getElementById('checkoutConfirm');
const checkoutTitle = document.getElementById('checkoutTitle');
const checkoutIcon = document.getElementById('checkoutIcon');
const checkoutMessage = document.getElementById('checkoutMessage');

checkoutBtn.addEventListener('click', function() {
    if (cartItemsList.length === 0) {
        // Empty cart message
        checkoutTitle.textContent = "Empty Cart";
        checkoutIcon.className = "fas fa-shopping-cart";
        checkoutIcon.style.color = "#ff6b6b";
        checkoutMessage.textContent = "Please select items to order before checking out.";
    } else {
        // Order confirmation message
        checkoutTitle.textContent = "Order Confirmation";
        checkoutIcon.className = "fas fa-check-circle";
        checkoutIcon.style.color = "#4CAF50";
        checkoutMessage.textContent = "Your order has been received and will be delivered soon!";
    }
    
    checkoutPopup.classList.add('active');
    cartOverlay.classList.add('active');
});

closeCheckoutPopup.addEventListener('click', function() {
    checkoutPopup.classList.remove('active');
    cartOverlay.classList.remove('active');
});

checkoutConfirm.addEventListener('click', function() {
    checkoutPopup.classList.remove('active');
    cartOverlay.classList.remove('active');
    
    // If order was successful, clear the cart
    if (cartItemsList.length > 0) {
        cartItemsList = [];
        totalPrice = 0;
        cartCount.textContent = '0';
        updateCartUI();
        localStorage.removeItem('cartItems');
        localStorage.removeItem('cartTotal');
    }
});

// Close checkout popup when clicking outside
checkoutPopup.addEventListener('click', function(e) {
    if (e.target === checkoutPopup) {
        checkoutPopup.classList.remove('active');
        cartOverlay.classList.remove('active');
    }
});

// Also update the cart count on page load
cartCount.textContent = cartItemsList.length;
updateCartUI();

            window.addToCart = function(name, price) {
                cartItemsList.push({ name, price });
                totalPrice += price;
                cartCount.textContent = cartItemsList.length;
                updateCartUI();

                // Visual feedback for adding to cart
                const buttons = document.querySelectorAll('.add-to-cart-btn');
                buttons.forEach(btn => {
                    if (btn.textContent.includes(name.split(' ')[0])) {
                        btn.classList.add('added');
                        btn.innerHTML = '<i class="fas fa-check"></i> Added';
                        setTimeout(() => {
                            btn.classList.remove('added');
                            btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
                        }, 2000);
                    }
                });
            };

            window.removeFromCart = function(index) {
                totalPrice -= cartItemsList[index].price;
                cartItemsList.splice(index, 1);
                cartCount.textContent = cartItemsList.length;
                updateCartUI();
            };

            cartBtn.addEventListener('click', () => {
                cartDrawer.classList.add('active');
                cartOverlay.classList.add('active');
            });

            closeCart.addEventListener('click', () => {
                cartDrawer.classList.remove('active');
                cartOverlay.classList.remove('active');
            });

            cartOverlay.addEventListener('click', () => {
                cartDrawer.classList.remove('active');
                cartOverlay.classList.remove('active');
            });

            // Go to top button functionality
            const goTopBtn = document.getElementById('goTopBtn');

            window.onscroll = function() {
                if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
                    goTopBtn.style.display = 'flex';
                } else {
                    goTopBtn.style.display = 'none';
                }
            };

            goTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // Theme toggle functionality (only on home page)
            const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches; {
                const themeToggle = document.getElementById('themeToggle');
                const themeIcon = document.getElementById('themeIcon');
                const body = document.body;
                
                themeToggle.style.display = 'flex';
                
                // Check for saved theme preference or respect OS preference
                const savedTheme = localStorage.getItem("theme");
                const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                
                if (savedTheme === "light" || (!savedTheme && !prefersDark)) {
                    body.classList.add("light-theme");
                    themeIcon.classList.remove("fa-moon");
                    themeIcon.classList.add("fa-sun");
                }

                themeToggle.addEventListener("click", () => {
                    body.classList.toggle("light-theme");

                    if (body.classList.contains("light-theme")) {
                        themeIcon.classList.remove("fa-moon");
                        themeIcon.classList.add("fa-sun");
                        localStorage.setItem("theme", "light");
                    } else {
                        themeIcon.classList.remove("fa-sun");
                        themeIcon.classList.add("fa-moon");
                        localStorage.setItem("theme", "dark");
                    }
                });
            }

            // Form submission handling
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                if (form.id) {
                    form.addEventListener('submit', function(e) {
                        e.preventDefault();
                        
                        // Validate form
                        let isValid = true;
                        const requiredFields = form.querySelectorAll('[required]');
                        
                        requiredFields.forEach(field => {
                            if (!field.value.trim()) {
                                isValid = false;
                                field.style.borderColor = 'red';
                            } else {
                                field.style.borderColor = '';
                            }
                        });
                        
                        if (!isValid) {
                            alert('Please fill in all required fields.');
                            return;
                        }
                        
                        // In a real application, you would send the form data to a server here
                        // For this example, we'll just show the success message
                        
                        const successMessage = document.getElementById('successMessage');
                        if (successMessage) {
                            form.style.display = 'none';
                            successMessage.style.display = 'block';
                            // Scroll to success message
                            successMessage.scrollIntoView({ behavior: 'smooth' });
                        } else {
                            alert('Form submitted successfully!');
                            form.reset();
                        }
                    });
                }
            });
        });
                // Menu Download Function
        document.addEventListener('DOMContentLoaded', function() {
            const menuDownloadBtn = document.getElementById('menuDownloadBtn');
            
            if (menuDownloadBtn) {
                menuDownloadBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    downloadMenu();
                });
            }
            
            function downloadMenu() {
                // Create a temporary link element
                const link = document.createElement('a');
                
                // Set the href to the PDF file path
                link.href = '/Menu/menu.pdf'; 
                
                // Set the download attribute with a filename
                link.download = 'Shale_Pizzazzz_Menu.pdf';
                
                // Append to the body, click, and remove
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Optional: Show a confirmation message
                alert('Menu download started! If it doesn\'t start automatically, check your downloads folder.');
            }
        });