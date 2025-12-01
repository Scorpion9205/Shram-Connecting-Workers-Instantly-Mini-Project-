 const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        const navAuth = document.getElementById('navAuth');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            navAuth.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a, .nav-auth button').forEach(item => {
            item.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                navAuth.classList.remove('active');
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Page navigation
        function showPage(pageId) {
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(pageId).classList.add('active');
            window.scrollTo(0, 0);
        }

        // Scroll to section
        function scrollToSection(sectionId) {
            const section = document.getElementById(sectionId);
            if (section) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                const sectionPosition = section.offsetTop - navHeight;
                window.scrollTo({
                    top: sectionPosition,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            navAuth.classList.remove('active');
        }

        // Modal functions
        function openModal(modalId) {
            const modal = document.getElementById(modalId);
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            const modal = document.getElementById(modalId);
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
            
            // Clear messages
            const message = modal.querySelector('.message');
            if (message) {
                message.classList.remove('active', 'success', 'error');
            }
        }

        function switchModal(currentModalId, targetModalId) {
            closeModal(currentModalId);
            setTimeout(() => openModal(targetModalId), 300);
        }

        // Close modal when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeModal(modal.id);
                }
            });
        });

        // Form submission handlers
        function handleLogin(event) {
            event.preventDefault();
            
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();
            const messageEl = document.getElementById('loginMessage');

            // Validation
            if (!email || !password) {
                showMessage(messageEl, 'Please fill in all fields', 'error');
                return;
            }

            if (password.length < 6) {
                showMessage(messageEl, 'Password must be at least 6 characters', 'error');
                return;
            }

            // Success
            showMessage(messageEl, 'Login successful! Welcome back to Shram.', 'success');
            
            // Simulate login and close modal after 2 seconds
            setTimeout(() => {
                closeModal('loginModal');
                document.getElementById('loginForm').reset();
            }, 2000);
        }

        function handleSignup(event) {
            event.preventDefault();
            
            const name = document.getElementById('signupName').value.trim();
            const phone = document.getElementById('signupPhone').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value.trim();
            const role = document.getElementById('signupRole').value;
            const messageEl = document.getElementById('signupMessage');

            // Validation
            if (!name || !phone || !email || !password || !role) {
                showMessage(messageEl, 'Please fill in all fields', 'error');
                return;
            }

            if (phone.length < 10) {
                showMessage(messageEl, 'Please enter a valid phone number', 'error');
                return;
            }

            if (password.length < 6) {
                showMessage(messageEl, 'Password must be at least 6 characters', 'error');
                return;
            }

            // Success
            const roleText = role === 'hire' ? 'employer' : 'worker';
            showMessage(messageEl, `Account created successfully! Welcome to Shram as ${roleText}.`, 'success');
            
            // Close modal after 2 seconds
            setTimeout(() => {
                closeModal('signupModal');
                document.getElementById('signupForm').reset();
            }, 2000);
        }

        function handleHire(event) {
            event.preventDefault();
            
            const name = document.getElementById('hireName').value.trim();
            const phone = document.getElementById('hirePhone').value.trim();
            const location = document.getElementById('hireLocation').value.trim();
            const category = document.getElementById('hireCategory').value;
            const date = document.getElementById('hireDate').value;
            const workers = document.getElementById('hireWorkers').value;
            const details = document.getElementById('hireDetails').value.trim();
            const messageEl = document.getElementById('hireMessage');

            // Validation
            if (!name || !phone || !location || !category || !date || !workers || !details) {
                showMessage(messageEl, 'Please fill in all fields', 'error');
                return;
            }

            if (phone.length < 10) {
                showMessage(messageEl, 'Please enter a valid phone number', 'error');
                return;
            }

            // Check if date is not in the past
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                showMessage(messageEl, 'Please select a future date', 'error');
                return;
            }

            // Success
            showMessage(messageEl, 'Request submitted successfully! We will connect you with suitable workers soon.', 'success');
            
            // Close modal after 2.5 seconds
            setTimeout(() => {
                closeModal('hireModal');
                document.getElementById('hireForm').reset();
            }, 2500);
        }

        function handleBeHired(event) {
            event.preventDefault();
            
            const name = document.getElementById('workerName').value.trim();
            const phone = document.getElementById('workerPhone').value.trim();
            const age = document.getElementById('workerAge').value;
            const location = document.getElementById('workerLocation').value.trim();
            const skill = document.getElementById('workerSkill').value;
            const experience = document.getElementById('workerExperience').value;
            const wage = document.getElementById('workerWage').value;
            const details = document.getElementById('workerDetails').value.trim();
            const messageEl = document.getElementById('beHiredMessage');

            // Validation
            if (!name || !phone || !age || !location || !skill || !experience || !wage || !details) {
                showMessage(messageEl, 'Please fill in all fields', 'error');
                return;
            }

            if (phone.length < 10) {
                showMessage(messageEl, 'Please enter a valid phone number', 'error');
                return;
            }

            if (age < 18 || age > 65) {
                showMessage(messageEl, 'Age must be between 18 and 65', 'error');
                return;
            }

            if (wage < 300) {
                showMessage(messageEl, 'Minimum wage should be ₹300', 'error');
                return;
            }

            // Success
            showMessage(messageEl, 'Registration successful! Your profile will be reviewed and activated within 24 hours.', 'success');
            
            // Close modal after 2.5 seconds
            setTimeout(() => {
                closeModal('beHiredModal');
                document.getElementById('beHiredForm').reset();
            }, 2500);
        }

        // Helper function to show messages
        function showMessage(element, text, type) {
            element.textContent = text;
            element.className = `message ${type} active`;
            
            // Auto-hide error messages after 5 seconds
            if (type === 'error') {
                setTimeout(() => {
                    element.classList.remove('active');
                }, 5000);
            }
        }

        // Set minimum date for hire form
        document.addEventListener('DOMContentLoaded', () => {
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('hireDate').setAttribute('min', today);
        });

        // Handle contact form submission
        function handleContactForm(event) {
            event.preventDefault();
            const form = event.target;
            
            // Show success message
            alert('Thank you for contacting us! We will get back to you within 24 hours.');
            
            // Reset form
            form.reset();
        }

        // Smooth scroll for internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });