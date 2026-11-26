document.addEventListener('DOMContentLoaded', () => {
    
    // --- Current Year in Footer ---
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // =========================================
    // PIXEL-PERFECT PRELOADER ASSEMBLY SEQUENCE
    // =========================================
    const preloader = document.getElementById('preloader');
    const preloaderBackdrop = document.querySelector('.preloader-backdrop');
    const preloaderGlow = document.getElementById('preloaderGlow');
    const preloaderSunflowerAura = document.getElementById('preloaderSunflowerAura');
    const preloaderAssembly = document.getElementById('preloaderAssembly');
    const preloaderMicImg = document.getElementById('preloaderMicImg');
    const preloaderKBImg = document.getElementById('preloaderKBImg');
    const preloaderTextGroup = document.getElementById('preloaderTextGroup');

    if (preloader && typeof gsap !== 'undefined') {
        const tl = gsap.timeline({
            onComplete: () => {
                document.body.classList.remove('is-preloading');
                preloader.style.display = 'none';
            }
        });

        // --- Step 1: Initial State ---
        gsap.set(preloaderKBImg, { opacity: 0, scale: 0.85 });
        gsap.set(preloaderMicImg, { x: '-70vw', opacity: 0 });
        gsap.set(preloaderTextGroup, { opacity: 0, y: 25 });
        gsap.set(preloaderSunflowerAura, { scale: 0.5, opacity: 0 });

        // --- Step 2: Heartbeat Awakening of KB Monogram ---
        // Slowly comes to life with a gentle, breathing pulse (1.8s)
        tl.to(preloaderKBImg, {
            opacity: 1,
            scale: 1.08,
            duration: 1.2,
            ease: 'power1.inOut'
        });
        tl.to(preloaderKBImg, {
            scale: 1.0,
            duration: 0.6,
            ease: 'power1.inOut'
        });

        // --- Step 3: Golden Microphone Glide & Docking ---
        // Mic glides smoothly from left (-70vw to 0, 1.8s) docking flush against 'K' stem
        tl.to(preloaderMicImg, {
            x: 0,
            opacity: 1,
            duration: 1.8,
            ease: 'power3.out'
        }, "-=0.4");

        // Gold drop-shadow impact on docking
        tl.to([preloaderMicImg, preloaderKBImg], {
            filter: 'drop-shadow(0 0 35px rgba(212, 175, 55, 0.85))',
            duration: 0.5
        });

        // --- Step 4: Text Unfold from Below ---
        // "MC KIRAN BARTHWAL" + gold line + "HOSTING YOUR NEXT MEMORY" rise gently from below (1.2s)
        tl.to(preloaderTextGroup, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power2.out'
        });

        // --- Step 5: Sunflower Aura Expansion ---
        // After text is revealed, sunflower aura blooms slowly in background (1.5s)
        tl.to(preloaderSunflowerAura, {
            scale: 1.35,
            opacity: 0.6,
            duration: 1.5,
            ease: 'power2.out'
        }, "-=0.6");

        // --- Step 6: Cinematic Pause Hold ---
        // Hold full assembled emblem comfortably (0.8s hold)
        tl.to({}, { duration: 0.8 });

        // --- Step 7: Morph Sunflower into Watermark & Header Morph ---
        // Sunflower Morph: scale down to 1.0, fade to opacity 0.04 (matching persistent background watermark!)
        tl.to(preloaderSunflowerAura, {
            scale: 1.0,
            opacity: 0.04,
            duration: 1.8,
            ease: 'power2.inOut'
        });

        // Calculate dynamic offset & scale from preloaderAssembly center to top-left navbar logo (.logo-link img)
        const navbarLogo = document.querySelector('.logo-link img') || document.querySelector('.logo-link');
        let targetX = -window.innerWidth * 0.38;
        let targetY = -window.innerHeight * 0.42;
        let targetScale = 0.25;

        if (navbarLogo && preloaderAssembly) {
            const logoRect = navbarLogo.getBoundingClientRect();
            const assemblyRect = preloaderAssembly.getBoundingClientRect();

            if (logoRect.height > 0 && assemblyRect.height > 0) {
                targetScale = Math.min(Math.max(logoRect.height / assemblyRect.height, 0.18), 0.35);
                const logoCenterX = logoRect.left + (logoRect.width / 2);
                const logoCenterY = logoRect.top + (logoRect.height / 2);
                const assemblyCenterX = assemblyRect.left + (assemblyRect.width / 2);
                const assemblyCenterY = assemblyRect.top + (assemblyRect.height / 2);

                targetX = logoCenterX - assemblyCenterX;
                targetY = logoCenterY - assemblyCenterY;
            }
        }

        // Fade out dark preloader backdrop smoothly to reveal homepage underneath (1.8s)
        tl.to(preloaderBackdrop, {
            opacity: 0,
            duration: 1.8,
            ease: 'power2.inOut'
        }, "<");

        tl.to(preloaderAssembly, {
            scale: targetScale,
            x: targetX,
            y: targetY,
            opacity: 0,
            duration: 1.8,
            ease: 'power3.inOut'
        }, "<");

        // Stagger Hero Entrance
        tl.fromTo('.hero-title', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, "-=0.6");
        tl.fromTo('.hero-subtitle', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, "-=0.7");
        tl.fromTo('.hero-cta', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, "-=0.6");
    } else if (preloader) {
        // Fallback if GSAP CDN fails
        setTimeout(() => {
            if (preloaderBackdrop) preloaderBackdrop.style.opacity = '0';
            document.body.classList.remove('is-preloading');
            setTimeout(() => { preloader.style.display = 'none'; }, 1000);
        }, 1200);
    }

    // Magnetic Button Cursor Feedback
    const magneticBtns = document.querySelectorAll('.btn-glow, .btn-primary, .open-booking-modal');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const mouseX = e.clientX - rect.left - rect.width / 2;
            const mouseY = e.clientY - rect.top - rect.height / 2;
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, {
                    x: mouseX * 0.25,
                    y: mouseY * 0.25,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });

        btn.addEventListener('mouseleave', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, {
                    x: 0,
                    y: 0,
                    duration: 0.6,
                    ease: 'elastic.out(1, 0.4)'
                });
            }
        });
    });

    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- Active Link Highlighting on Scroll ---
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && current && href.includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Intersection Observer for Scroll Animations ---
    const fadeElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in');
    
    const appearOptions = {
        threshold: 0.02,
        rootMargin: "50px 0px 50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            
            // If it's the achievements section, trigger counters
            if (entry.target.classList.contains('counter-item')) {
                const counter = entry.target.querySelector('.counter-number');
                startCounter(counter);
            }
            
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // Safety fallback: Ensure all fade elements become visible if JS observer is delayed
    setTimeout(() => {
        fadeElements.forEach(el => el.classList.add('visible'));
    }, 2500);

    // --- Numbers Counter Animation ---
    function startCounter(counterElement) {
        const target = +counterElement.getAttribute('data-target');
        const duration = 2000; // ms
        const stepTime = Math.abs(Math.floor(duration / target));
        let current = 0;
        
        // Fast counting for large numbers, slow for small
        const increment = target > 50 ? Math.ceil(target / 50) : 1;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counterElement.textContent = target + (target > 10 ? '+' : '');
                clearInterval(timer);
            } else {
                counterElement.textContent = current;
            }
        }, stepTime);
    }

    // --- Dynamic Gallery Generator & Filtering ---
    const galleryGrid = document.getElementById('dynamicGalleryGrid') || document.querySelector('.gallery-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderGalleryItem(item, index) {
        const a = document.createElement('a');
        const delayClass = index % 3 === 1 ? 'delay-1' : (index % 3 === 2 ? 'delay-2' : '');
        a.className = `gallery-item ${item.type} scale-in visible ${delayClass}`.trim();
        a.href = item.src;
        if (item.category) a.setAttribute('data-category', item.category);

        if (item.type === 'video') {
            a.classList.add('popup-youtube');
            a.innerHTML = `
                <img src="${item.thumb}" alt="${item.alt || item.title}" loading="lazy">
                <div class="gallery-overlay"><i class="fas fa-play"></i></div>
            `;
        } else {
            a.innerHTML = `
                <img src="${item.src}" alt="${item.alt || item.title}" loading="lazy">
                <div class="gallery-overlay"><i class="fas fa-search-plus"></i></div>
            `;
        }

        a.addEventListener('click', lightboxHandler);
        return a;
    }

    // Try fetching gallery-data.json dynamically; if present, render dynamically
    if (galleryGrid && window.fetch) {
        fetch('gallery-data.json')
            .then(res => {
                if (res.ok) return res.json();
                throw new Error('Fallback to static HTML');
            })
            .then(data => {
                if (Array.isArray(data) && data.length > 0) {
                    galleryGrid.innerHTML = '';
                    data.forEach((item, idx) => {
                        galleryGrid.appendChild(renderGalleryItem(item, idx));
                    });
                }
            })
            .catch(() => {
                // Static HTML fallback already present in index.html, attach lightbox
                document.querySelectorAll('.gallery-item').forEach(item => {
                    item.addEventListener('click', lightboxHandler);
                });
            });
    } else {
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', lightboxHandler);
        });
    }

    // Gallery Filtering
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });
        });
    });

    // --- Lightbox Functionality ---
    const lightbox = document.getElementById('lightbox');
    const lightboxContent = document.querySelector('.lightbox-content');
    const closeLightbox = document.querySelector('.close-lightbox');

    function lightboxHandler(e) {
        e.preventDefault();
        const target = e.currentTarget;
        const isVideo = target.classList.contains('video');
        const source = target.getAttribute('href');
        
        lightboxContent.innerHTML = ''; // Clear previous
        
        if (isVideo) {
            const iframe = document.createElement('iframe');
            iframe.src = source.includes('?') ? `${source}&autoplay=1` : `${source}?autoplay=1&rel=0`;
            iframe.width = "560";
            iframe.height = "315";
            iframe.frameBorder = "0";
            iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
            iframe.allowFullscreen = true;
            iframe.style.width = '100%';
            iframe.style.maxWidth = '400px';
            iframe.style.height = '70vh';
            
            lightboxContent.appendChild(iframe);
        } else {
            const img = document.createElement('img');
            img.src = source;
            img.alt = "Gallery Image";
            lightboxContent.appendChild(img);
        }
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    closeLightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
        lightboxContent.innerHTML = ''; // Stop video playback
        document.body.style.overflow = 'auto'; // Restore scrolling
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            lightboxContent.innerHTML = '';
            document.body.style.overflow = 'auto';
        }
    });

    // --- Testimonial Carousel ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('testiPrev');
    const nextBtn = document.getElementById('testiNext');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    if(prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            let next = currentSlide - 1;
            if (next < 0) next = slides.length - 1;
            showSlide(next);
        });

        nextBtn.addEventListener('click', () => {
            let next = currentSlide + 1;
            if (next >= slides.length) next = 0;
            showSlide(next);
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showSlide(index));
        });
        
        // Auto slide
        setInterval(() => {
            let next = currentSlide + 1;
            if (next >= slides.length) next = 0;
            showSlide(next);
        }, 8000);
    }

    // =========================================
    // MULTI-STEP BOOKING WIZARD & MODAL ENGINE
    // =========================================
    
    // Google Apps Script Web App for silent lead capture & instant email alerts
    const GOOGLE_SCRIPT_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzjUGzapbUBoUc2WVGhWtE59Vf7imLD1wk69f8aeliho60YVrKljv9pTgncuBb5tEm6/exec';

    // Populate wizards dynamically from reusable template
    function populateWizard(containerId, prefix) {
        const container = document.getElementById(containerId);
        const template = document.getElementById('bookingWizardTemplate');
        if (container && template) {
            const clone = template.content.cloneNode(true);
            clone.querySelectorAll('[data-id]').forEach(el => {
                const baseId = el.getAttribute('data-id');
                el.id = `${prefix}-${baseId}`;
            });
            clone.querySelectorAll('label[data-for]').forEach(el => {
                const baseFor = el.getAttribute('data-for');
                el.setAttribute('for', `${prefix}-${baseFor}`);
            });
            container.appendChild(clone);
        }
    }
    populateWizard('inlineBookingWizard', 'inline');
    populateWizard('modalBookingWizard', 'modal');

    // Set minimum date picker to today & enable clicking anywhere on input box to open calendar
    const todayISO = new Date().toISOString().split('T')[0];
    document.querySelectorAll('.wizard-input-date').forEach(input => {
        input.setAttribute('min', todayISO);
        input.addEventListener('click', () => {
            try {
                if (typeof input.showPicker === 'function') {
                    input.showPicker();
                }
            } catch (err) {
                // Fallback for environments restricting showPicker
            }
        });
    });

    // Booking Modal Open & Close Triggers
    const bookingModal = document.getElementById('bookingModal');
    const openModalBtns = document.querySelectorAll('.open-booking-modal');
    const closeModalBtn = document.querySelector('.close-booking-modal');

    // Smooth scroll to bottom booking section (#contact)
    function scrollToBookingSection(e) {
        if (e) e.preventDefault();
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            // Close mobile menu if active
            const navMenuEl = document.querySelector('.nav-menu');
            const menuToggleEl = document.querySelector('.menu-toggle');
            if (navMenuEl && navMenuEl.classList.contains('active')) {
                navMenuEl.classList.remove('active');
                if (menuToggleEl) {
                    const icon = menuToggleEl.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            }
            const headerEl = document.getElementById('header');
            const navOffset = headerEl ? headerEl.offsetHeight : 80;
            const targetPos = contactSection.getBoundingClientRect().top + window.pageYOffset - navOffset;
            window.scrollTo({
                top: targetPos,
                behavior: 'smooth'
            });
        }
    }

    function openBookingModal() {
        // Fallback redirection to bottom booking section
        scrollToBookingSection();
    }

    function closeBookingModal() {
        if (!bookingModal) return;
        bookingModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', scrollToBookingSection);
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeBookingModal);
    }

    if (bookingModal) {
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeBookingModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && bookingModal && bookingModal.classList.contains('active')) {
            closeBookingModal();
        }
    });

    // Interactive Pill Selections
    document.querySelectorAll('.select-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            const parentGrid = pill.parentElement;
            parentGrid.querySelectorAll('.select-pill').forEach(p => {
                p.classList.remove('active');
                p.style.borderColor = '';
            });
            pill.classList.add('active');

            // Toggle custom duration input field if custom pill is selected
            const parentGroup = pill.closest('.form-group');
            if (parentGroup) {
                const customWrapper = parentGroup.querySelector('.custom-duration-wrapper');
                if (customWrapper) {
                    if (pill.classList.contains('pill-custom-duration')) {
                        customWrapper.style.display = 'block';
                        const customInput = customWrapper.querySelector('.wizard-input-custom-duration');
                        if (customInput) customInput.focus();
                    } else {
                        customWrapper.style.display = 'none';
                    }
                }
            }
        });
    });

    // Currency Toggle Selections
    document.querySelectorAll('.currency-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const parentToggle = btn.parentElement;
            parentToggle.querySelectorAll('.currency-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Wizard Engine Functionality for Inline & Modal Wizards
    const stepTitles = {
        1: "Client Profile & Contact",
        2: "Event Type & Stakeholder Role",
        3: "Date, City & Duration",
        4: "Commercial Proposal & Preferences",
        5: "Booking Request Confirmation"
    };

    const stepPercentages = {
        1: "25%",
        2: "50%",
        3: "75%",
        4: "100%",
        5: "100%"
    };

    function initWizard(wizardId) {
        const container = document.getElementById(wizardId);
        if (!container) return;

        let currentStep = 1;

        const badge = container.querySelector('.step-badge');
        const titleText = container.querySelector('.step-title-text');
        const progressFill = container.querySelector('.wizard-progress-fill');
        const steps = container.querySelectorAll('.wizard-step');
        const nextBtns = container.querySelectorAll('.btn-next-step');
        const prevBtns = container.querySelectorAll('.btn-prev-step');
        const submitBtn = container.querySelector('.btn-submit-wizard');
        const resetBtn = container.querySelector('.btn-reset-wizard');

        function updateStepView(newStep) {
            steps.forEach(stepEl => {
                const stepNum = parseInt(stepEl.getAttribute('data-step'));
                if (stepNum === newStep) {
                    stepEl.classList.add('active');
                } else {
                    stepEl.classList.remove('active');
                }
            });

            currentStep = newStep;
            if (badge) badge.textContent = `Step ${Math.min(currentStep, 4)} of 4`;
            if (titleText) titleText.textContent = stepTitles[currentStep] || '';
            if (progressFill) progressFill.style.width = stepPercentages[currentStep] || '100%';
        }

        function validateStep(stepNum) {
            let isValid = true;
            const currentStepEl = container.querySelector(`.wizard-step[data-step="${stepNum}"]`);
            if (!currentStepEl) return true;

            // Clear previous errors
            currentStepEl.querySelectorAll('input, select, .select-pill').forEach(el => {
                el.style.borderColor = '';
            });

            if (stepNum === 1) {
                const nameInput = currentStepEl.querySelector('.wizard-input-name');
                const phoneInput = currentStepEl.querySelector('.wizard-input-phone');
                const emailInput = currentStepEl.querySelector('.wizard-input-email');

                if (!nameInput.value.trim()) {
                    nameInput.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
                if (!phoneInput.value.trim() || phoneInput.value.trim().length < 7) {
                    phoneInput.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
                if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
                    emailInput.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
            } else if (stepNum === 2) {
                const eventTypeSelect = currentStepEl.querySelector('.wizard-input-eventtype');
                const roleSelect = currentStepEl.querySelector('.wizard-input-role');

                if (eventTypeSelect && !eventTypeSelect.value) {
                    eventTypeSelect.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
                if (roleSelect && !roleSelect.value) {
                    roleSelect.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
            } else if (stepNum === 3) {
                const dateInput = currentStepEl.querySelector('.wizard-input-date');
                const locationInput = currentStepEl.querySelector('.wizard-input-location');
                const activeDurationPill = currentStepEl.querySelector('.wizard-duration-pills .select-pill.active');
                const customDurationPill = currentStepEl.querySelector('.wizard-duration-pills .select-pill.active.pill-custom-duration');
                const customDurationInput = currentStepEl.querySelector('.wizard-input-custom-duration');

                if (!dateInput.value) {
                    dateInput.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
                if (!locationInput.value.trim()) {
                    locationInput.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
                if (!activeDurationPill) {
                    currentStepEl.querySelectorAll('.wizard-duration-pills .select-pill').forEach(p => {
                        p.style.borderColor = '#ff4d4d';
                    });
                    isValid = false;
                }
                if (customDurationPill && customDurationInput && !customDurationInput.value.trim()) {
                    customDurationInput.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
            } else if (stepNum === 4) {
                const budgetInput = currentStepEl.querySelector('.wizard-input-budget');
                if (!budgetInput.value || parseFloat(budgetInput.value) <= 0) {
                    budgetInput.style.borderColor = '#ff4d4d';
                    isValid = false;
                }
            }

            return isValid;
        }

        nextBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (validateStep(currentStep)) {
                    updateStepView(currentStep + 1);
                }
            });
        });

        prevBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (currentStep > 1) {
                    updateStepView(currentStep - 1);
                }
            });
        });

        if (submitBtn) {
            submitBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (!validateStep(4)) return;

                // Collect full booking data
                const name = container.querySelector('.wizard-input-name').value.trim();
                const countryCode = container.querySelector('.wizard-input-country').value;
                const phone = container.querySelector('.wizard-input-phone').value.trim();
                const email = container.querySelector('.wizard-input-email').value.trim();
                
                const eventTypeSelect = container.querySelector('.wizard-input-eventtype');
                const eventTypePill = container.querySelector('.wizard-event-type-pills .select-pill.active');
                const eventType = eventTypeSelect ? eventTypeSelect.value : (eventTypePill ? eventTypePill.getAttribute('data-value') : 'Event');
                const eventName = container.querySelector('.wizard-input-eventname').value.trim();
                const role = container.querySelector('.wizard-input-role').value;

                const eventDate = container.querySelector('.wizard-input-date').value;
                const location = container.querySelector('.wizard-input-location').value.trim();
                const durationPill = container.querySelector('.wizard-duration-pills .select-pill.active');
                const customDurationInput = container.querySelector('.wizard-input-custom-duration');
                let duration = durationPill ? durationPill.getAttribute('data-value') : 'Half-Day';
                if (durationPill && durationPill.classList.contains('pill-custom-duration') && customDurationInput && customDurationInput.value.trim()) {
                    duration = customDurationInput.value.trim();
                }

                const currencyBtn = container.querySelector('.currency-btn.active');
                const currency = currencyBtn ? currencyBtn.getAttribute('data-currency') : 'INR';
                const budget = container.querySelector('.wizard-input-budget').value;
                const notes = container.querySelector('.wizard-input-notes').value.trim();

                // Format display text in step 5
                const displayEvent = eventName ? `${eventType} (${eventName})` : eventType;
                const formattedBudget = `${currency === 'INR' ? '₹' : '$'}${budget}`;
                const summaryEvent = container.querySelector('.wizard-summary-event');
                const summaryDate = container.querySelector('.wizard-summary-date');
                if (summaryEvent) summaryEvent.textContent = displayEvent;
                if (summaryDate) summaryDate.textContent = eventDate;

                // Build short, conversational WhatsApp message ready to hit send
                const whatsappText = encodeURIComponent(
                    `Hi Kiran! 👋 I just submitted a booking inquiry on your website for a *${displayEvent}* on *${eventDate}* in *${location}* (${duration}, budget: ${formattedBudget}). Looking forward to connecting!`
                );

                const whatsappBtn = container.querySelector('.wizard-whatsapp-btn');
                if (whatsappBtn) {
                    whatsappBtn.href = `https://wa.me/918328386380?text=${whatsappText}`;
                }

                // Show step 5 success screen immediately
                updateStepView(5);

                // Trigger celebration confetti
                const canvas = container.querySelector('.confetti-canvas');
                if (canvas) {
                    triggerConfetti(canvas);
                }

                // Silently dispatch lead data to Google Sheet + trigger instant email alert
                const leadData = {
                    name: name,
                    phone: `${countryCode} ${phone}`,
                    email: email,
                    eventType: displayEvent,
                    role: role,
                    date: eventDate,
                    location: location,
                    duration: duration,
                    currency: currency,
                    budget: budget,
                    notes: notes
                };

                if (GOOGLE_SCRIPT_WEBAPP_URL) {
                    fetch(GOOGLE_SCRIPT_WEBAPP_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: {
                            'Content-Type': 'text/plain;charset=utf-8'
                        },
                        body: JSON.stringify(leadData)
                    }).catch(err => {
                        console.warn('Silent booking sync notice:', err);
                    });
                }
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                // Reset inputs, selects, and duration pills
                container.querySelectorAll('input').forEach(i => i.value = '');
                container.querySelectorAll('textarea').forEach(t => t.value = '');
                container.querySelectorAll('select').forEach(s => {
                    if (s.classList.contains('wizard-input-country')) return;
                    s.selectedIndex = 0;
                });
                container.querySelectorAll('.wizard-duration-pills .select-pill').forEach(p => {
                    p.classList.remove('active');
                    p.style.borderColor = '';
                });
                const customWrapper = container.querySelector('.custom-duration-wrapper');
                if (customWrapper) customWrapper.style.display = 'none';
                updateStepView(1);
            });
        }
    }

    // Initialize both inline and modal wizards
    initWizard('inlineBookingWizard');
    initWizard('modalBookingWizard');

    // Golden Sunflower Petal & Metallic Glitter Confetti System
    function triggerConfetti(canvas) {
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.parentElement.clientWidth || 600;
        canvas.height = canvas.parentElement.clientHeight || 400;

        const particles = [];
        const petalColors = ['#FFE58F', '#D4AF37', '#FFC107', '#E5A93C', '#996515'];
        const glitterColors = ['#FFFFFF', '#FFF8DC', '#FFD700', '#F5DEB3'];

        // 50 Sunflower Petals + 35 Metallic Glitter Sparkles
        for (let i = 0; i < 85; i++) {
            const isPetal = i < 50;
            particles.push({
                isPetal: isPetal,
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: isPetal ? (Math.random() * 8 + 8) : (Math.random() * 3 + 1.5),
                color: isPetal ? petalColors[Math.floor(Math.random() * petalColors.length)] : glitterColors[Math.floor(Math.random() * glitterColors.length)],
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.09,
                speedY: isPetal ? (Math.random() * 2 + 1.8) : (Math.random() * 1.5 + 1.2),
                speedX: (Math.random() - 0.5) * 1.6,
                opacity: Math.random() * 0.4 + 0.6
            });
        }

        function drawPetal(ctx, p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;

            // Teardrop Sunflower Petal Shape
            ctx.beginPath();
            ctx.moveTo(0, -p.size);
            ctx.bezierCurveTo(p.size * 0.55, -p.size * 0.35, p.size * 0.55, p.size * 0.35, 0, p.size);
            ctx.bezierCurveTo(-p.size * 0.55, p.size * 0.35, -p.size * 0.55, -p.size * 0.35, 0, -p.size);
            ctx.fill();
            ctx.restore();
        }

        function drawGlitter(ctx, p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 5;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        let animationFrame;
        let count = 0;
        function loop() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.y += p.speedY;
                p.x += Math.sin(count * 0.05 + p.size) * p.speedX;
                p.rotation += p.rotationSpeed;

                if (p.isPetal) {
                    drawPetal(ctx, p);
                } else {
                    drawGlitter(ctx, p);
                }

                if (p.y > canvas.height + 25) {
                    p.y = -20;
                    p.x = Math.random() * canvas.width;
                }
            });

            count++;
            if (count < 220) {
                animationFrame = requestAnimationFrame(loop);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }
        loop();
    }

});

