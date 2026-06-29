/**
 * GenZ Gym - Interactive Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // MOBILE NAVIGATION MENU
  // ==========================================================================
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isExpanded = navMenu.classList.contains('open');
      mobileNavToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ==========================================================================
  // GYM MODE VS INVESTOR PITCH MODE TOGGLE
  // ==========================================================================
  const btnGymMode = document.getElementById('btn-gym-mode');
  const btnInvestorMode = document.getElementById('btn-investor-mode');
  const btnTriggerPitchMode = document.getElementById('btn-trigger-pitch-mode');
  const footerBtnPitchMode = document.getElementById('footer-btn-pitch-mode');
  const btnPitchContactRedirect = document.getElementById('btn-pitch-contact-redirect');

  function setMode(mode) {
    if (mode === 'pitch') {
      document.body.classList.add('pitch-mode-active');
      btnGymMode.classList.remove('active');
      btnGymMode.setAttribute('aria-pressed', 'false');
      btnInvestorMode.classList.add('active');
      btnInvestorMode.classList.add('investor-mode-active');
      btnInvestorMode.setAttribute('aria-pressed', 'true');
      
      // Auto scroll to top of deck
      window.scrollTo({ top: 80, behavior: 'smooth' });
    } else {
      document.body.classList.remove('pitch-mode-active');
      btnGymMode.classList.add('active');
      btnGymMode.setAttribute('aria-pressed', 'true');
      btnInvestorMode.classList.remove('active');
      btnInvestorMode.classList.remove('investor-mode-active');
      btnInvestorMode.setAttribute('aria-pressed', 'false');
    }
  }

  if (btnGymMode) btnGymMode.addEventListener('click', () => setMode('gym'));
  if (btnInvestorMode) btnInvestorMode.addEventListener('click', () => setMode('pitch'));
  if (btnTriggerPitchMode) btnTriggerPitchMode.addEventListener('click', () => setMode('pitch'));
  if (footerBtnPitchMode) {
    footerBtnPitchMode.addEventListener('click', (e) => {
      e.preventDefault();
      setMode('pitch');
    });
  }
  if (btnPitchContactRedirect) {
    btnPitchContactRedirect.addEventListener('click', () => {
      setMode('gym');
    });
  }

  // ==========================================================================
  // INVESTOR PITCH DECK SLIDES LOGIC
  // ==========================================================================
  let currentSlideIndex = 0;
  const slides = document.querySelectorAll('.pitch-slide');
  const dots = document.querySelectorAll('.slide-dot');
  const btnPrevSlide = document.getElementById('btn-prev-slide');
  const btnNextSlide = document.getElementById('btn-next-slide');

  function showSlide(index) {
    if (slides.length === 0) return;
    
    // Bounds check
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;
    
    currentSlideIndex = index;

    // Update slides visibility
    slides.forEach((slide, i) => {
      if (i === currentSlideIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update indicators
    dots.forEach((dot, i) => {
      if (i === currentSlideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  if (btnPrevSlide) btnPrevSlide.addEventListener('click', () => showSlide(currentSlideIndex - 1));
  if (btnNextSlide) btnNextSlide.addEventListener('click', () => showSlide(currentSlideIndex + 1));

  // Indicators click handler
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetIndex = parseInt(dot.getAttribute('data-slide'), 10);
      showSlide(targetIndex);
    });
  });

  // ==========================================================================
  // MEMBERSHIP PRICING CALCULATOR LOGIC
  // ==========================================================================
  const rangeMonths = document.getElementById('range-months');
  const labelMonths = document.getElementById('label-months');
  const btnTierBasic = document.getElementById('btn-tier-basic');
  const btnTierCoach = document.getElementById('btn-tier-coach');
  const calcPriceValue = document.getElementById('calc-price-value');
  const calcSavingsValue = document.getElementById('calc-savings-value');

  let currentTier = 'basic'; // basic or coach

  function updateCalculator() {
    if (!rangeMonths) return;

    const months = parseInt(rangeMonths.value, 10);
    
    // Update month label text
    if (months === 1) {
      labelMonths.textContent = '1 Month';
    } else {
      labelMonths.textContent = `${months} Months`;
    }

    // Base rates in INR
    const baseRate = (currentTier === 'basic') ? 2000 : 4999;
    
    // Discount based on duration
    let discount = 0;
    if (months >= 12) {
      discount = 0.30; // 30% discount for 1 year commitment
    } else if (months >= 6) {
      discount = 0.20; // 20% discount
    } else if (months >= 3) {
      discount = 0.10; // 10% discount
    }

    const discountedMonthly = Math.round(baseRate * (1 - discount));
    
    // Render outputs
    if (calcPriceValue) {
      calcPriceValue.textContent = discountedMonthly;
    }
    
    if (calcSavingsValue) {
      const discountPercentage = Math.round(discount * 100);
      if (discountPercentage > 0) {
        calcSavingsValue.textContent = `Save ${discountPercentage}% compared to standard monthly rates!`;
        calcSavingsValue.style.color = 'var(--success)';
      } else {
        calcSavingsValue.textContent = `Standard rate. Save 10% or more by choosing 3+ months.`;
        calcSavingsValue.style.color = 'var(--text-muted)';
      }
    }
  }

  // Bind pricing calculator event listeners
  if (rangeMonths) {
    rangeMonths.addEventListener('input', updateCalculator);
  }
  
  if (btnTierBasic && btnTierCoach) {
    btnTierBasic.addEventListener('click', () => {
      currentTier = 'basic';
      btnTierBasic.classList.add('active');
      btnTierCoach.classList.remove('active');
      updateCalculator();
    });

    btnTierCoach.addEventListener('click', () => {
      currentTier = 'coach';
      btnTierCoach.classList.add('active');
      btnTierBasic.classList.remove('active');
      updateCalculator();
    });
  }

  // Initial calculation
  updateCalculator();

  // ==========================================================================
  // DYNAMIC BMI CALCULATOR LOGIC
  // ==========================================================================
  const bmiWeightInput = document.getElementById('bmi-weight');
  const bmiHeightInput = document.getElementById('bmi-height');
  const btnCalculateBmi = document.getElementById('btn-calculate-bmi');
  const bmiScoreDisplay = document.getElementById('bmi-score-display');
  const bmiStatusDisplay = document.getElementById('bmi-status-display');
  const bmiDescDisplay = document.getElementById('bmi-desc-display');

  if (btnCalculateBmi) {
    btnCalculateBmi.addEventListener('click', () => {
      const weight = parseFloat(bmiWeightInput.value);
      const heightCm = parseFloat(bmiHeightInput.value);

      if (isNaN(weight) || weight <= 20 || weight > 250 || isNaN(heightCm) || heightCm <= 100 || heightCm > 250) {
        bmiScoreDisplay.textContent = '--.-';
        bmiStatusDisplay.textContent = 'Invalid Data';
        bmiStatusDisplay.style.color = 'var(--error)';
        bmiDescDisplay.textContent = 'Please enter normal weight (20-250kg) and height (100-250cm) numbers.';
        return;
      }

      // Math: BMI = weight (kg) / height^2 (meters)
      const heightM = heightCm / 100;
      const bmi = parseFloat((weight / (heightM * heightM)).toFixed(1));

      // Display score
      bmiScoreDisplay.textContent = bmi;

      // Classify BMI
      let status = '';
      let desc = '';
      let colorClass = '';

      if (bmi < 18.5) {
        status = 'Underweight';
        desc = 'Your weight is below the standard range. We recommend muscle building and nutrition planning.';
        colorClass = 'var(--accent-cyan)';
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        status = 'Normal Range';
        desc = 'Excellent! You are in a healthy body weight ratio. Focus on conditioning and power maintenance.';
        colorClass = 'var(--success)';
      } else if (bmi >= 25 && bmi <= 29.9) {
        status = 'Overweight';
        desc = 'Slightly above standard range. Dynamic training circuits and caloric deficit plans can assist.';
        colorClass = 'var(--accent-orange)';
      } else {
        status = 'Obese Class';
        desc = 'Higher metabolic ratios. We suggest personalized low-impact cardio classes and fitness coaching plans.';
        colorClass = 'var(--error)';
      }

      bmiStatusDisplay.textContent = status;
      bmiStatusDisplay.style.color = colorClass;
      bmiDescDisplay.textContent = desc;
    });
  }

  // ==========================================================================
  // CONTACT FORM VALIDATION & SIMULATED SUBMIT
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const formMessageBanner = document.getElementById('form-message-banner');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      
      const nameInput = document.getElementById('contact-name');
      const phoneInput = document.getElementById('contact-phone');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      // Clear previous banner
      formMessageBanner.className = 'form-message';
      formMessageBanner.textContent = '';
      formMessageBanner.style.display = 'none';

      // Validation flags
      let isValid = true;
      const errorMessages = [];

      if (!nameInput.value.trim()) {
        isValid = false;
        errorMessages.push('Name is required.');
      }

      if (!phoneInput.value.trim()) {
        isValid = false;
        errorMessages.push('Phone number is required.');
      }

      // Basic email regex checks
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailPattern.test(emailInput.value)) {
        isValid = false;
        errorMessages.push('A valid email address is required.');
      }

      if (!isValid) {
        formMessageBanner.classList.add('error');
        formMessageBanner.textContent = errorMessages.join(' ');
        formMessageBanner.style.display = 'block';
        return;
      }

      // If valid, show loading animation and simulate submission success
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Transmitting Consultation Data...';

      setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;

        // Display Success Banner
        formMessageBanner.classList.add('success');
        formMessageBanner.textContent = `Thank you, ${nameInput.value}! Your consultation ticket has been logged. A Peak Performance Coach will call you shortly.`;
        formMessageBanner.style.display = 'block';

        // Increment active member counter simulation
        const currentMembersElement = document.getElementById('stat-members');
        if (currentMembersElement) {
          const currentVal = parseInt(currentMembersElement.textContent.replace(/,/g, ''), 10);
          if (!isNaN(currentVal)) {
            currentMembersElement.textContent = (currentVal + 1).toLocaleString() + '+';
          }
        }

        // Reset form
        contactForm.reset();
      }, 1500);
    });
  }

  // ==========================================================================
  // REAL-TIME STAFFED HOURS CHECKER
  // ==========================================================================
  const hoursElement = document.getElementById('gym-current-hours');
  function checkStaffedStatus() {
    if (!hoursElement) return;

    const now = new Date();
    const currentHour = now.getHours();

    // Staffed hours: 6 AM to 10 PM (6 to 22)
    if (currentHour >= 6 && currentHour < 22) {
      hoursElement.textContent = 'Open (Staffed: 6:00 AM - 10:00 PM)';
      hoursElement.style.color = 'var(--success)';
    } else {
      hoursElement.textContent = 'Open (Access Only - No staff on duty)';
      hoursElement.style.color = 'var(--accent-cyan)';
    }
  }
  
  checkStaffedStatus();
  // Check hourly
  setInterval(checkStaffedStatus, 60000 * 60);

  // ==========================================================================
  // NAVIGATION INTERACTIVE ACTIVE STATE SCROLLING INDICATOR
  // ==========================================================================
  const sections = document.querySelectorAll('main > section');
  const menuLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // If Pitch Mode is active, bypass this
    if (document.body.classList.contains('pitch-mode-active')) return;

    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // offset header height

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      menuLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });

});
