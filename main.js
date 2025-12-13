// Solo Female Travel Safety Platform - Main JavaScript

// Global variables
let currentQuestion = 0;
let assessmentData = {};
let safetyScore = 0;
let particleSystem;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeParticleBackground();
    initializeTypedText();
    initializeTrendChart();
    initializeScrollAnimations();
    initializeSafetyAssessment();
});

// Particle Background System
function initializeParticleBackground() {
    const sketch = (p) => {
        let particles = [];
        const numParticles = 50;
        
        p.setup = () => {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particle-bg');
            
            // Create particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.1, 0.3)
                });
            }
        };
        
        p.draw = () => {
            p.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(45, 90, 61, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
            });
            
            // Draw connections
            particles.forEach((particle, i) => {
                particles.slice(i + 1).forEach(otherParticle => {
                    const distance = p.dist(particle.x, particle.y, otherParticle.x, otherParticle.y);
                    if (distance < 100) {
                        const alpha = p.map(distance, 0, 100, 0.1, 0);
                        p.stroke(45, 90, 61, alpha * 255);
                        p.strokeWeight(1);
                        p.line(particle.x, particle.y, otherParticle.x, otherParticle.y);
                    }
                });
            });
        };
        
        p.windowResized = () => {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    };
    
    particleSystem = new p5(sketch);
}

// Typed text animation
function initializeTypedText() {
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Travel with Confidence',
                'Travel with Community',
                'Travel with Safety',
                'Travel with Safely'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Initialize trend chart
function initializeTrendChart() {
    if (document.getElementById('trend-chart')) {
        const chart = echarts.init(document.getElementById('trend-chart'));
        
        const option = {
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                top: '10%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                axisLine: { show: false },
                axisTick: { show: false },
                axisLabel: { 
                    color: '#3A3A3A',
                    fontSize: 10
                }
            },
            yAxis: {
                type: 'value',
                show: false
            },
            series: [{
                data: [7.2, 7.8, 8.1, 8.5, 8.9, 9.2],
                type: 'line',
                smooth: true,
                lineStyle: {
                    color: '#6B8E5A',
                    width: 3
                },
                itemStyle: {
                    color: '#6B8E5A'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(107, 142, 90, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(107, 142, 90, 0.05)'
                        }]
                    }
                }
            }]
        };
        
        chart.setOption(option);
        
        // Resize chart on window resize
        window.addEventListener('resize', () => {
            chart.resize();
        });
    }
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all safety cards
    document.querySelectorAll('.safety-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// Safety Assessment System
function initializeSafetyAssessment() {
    assessmentData = {
        destination: '',
        experience: 0,
        accommodation: '',
        safetyDevices: [],
        completed: false
    };
}

function startAssessment() {
    document.getElementById('assessment-container').classList.add('hidden');
    document.getElementById('assessment-questions').classList.remove('hidden');
    showQuestion(0);
}

function showQuestion(index) {
    const questions = document.querySelectorAll('.assessment-question');
    questions.forEach((q, i) => {
        if (i === index) {
            q.classList.add('visible');
            q.style.display = 'block';
        } else {
            q.classList.remove('visible');
            q.style.display = 'none';
        }
    });
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    prevBtn.disabled = index === 0;
    prevBtn.classList.toggle('opacity-50', index === 0);
    
    if (index === questions.length - 1) {
        nextBtn.textContent = 'Calculate Score';
        nextBtn.onclick = calculateSafetyScore;
    } else {
        nextBtn.textContent = 'Next';
        nextBtn.onclick = nextQuestion;
    }
    
    currentQuestion = index;
}

function nextQuestion() {
    // Save current question data
    saveCurrentQuestionData();
    
    // Show next question
    if (currentQuestion < 3) {
        showQuestion(currentQuestion + 1);
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        showQuestion(currentQuestion - 1);
    }
}

function saveCurrentQuestionData() {
    switch (currentQuestion) {
        case 0:
            assessmentData.destination = document.getElementById('destination').value;
            break;
        case 1:
            const experienceRadio = document.querySelector('input[name="experience"]:checked');
            if (experienceRadio) {
                assessmentData.experience = parseInt(experienceRadio.value);
            }
            break;
        case 2:
            const accommodationRadio = document.querySelector('input[name="accommodation"]:checked');
            if (accommodationRadio) {
                assessmentData.accommodation = accommodationRadio.value;
            }
            break;
        case 3:
            const safetyDevices = document.querySelectorAll('input[type="checkbox"]:checked');
            assessmentData.safetyDevices = Array.from(safetyDevices).map(device => device.value);
            break;
    }
}

function calculateSafetyScore() {
    saveCurrentQuestionData();
    
    let score = 0;
    let maxScore = 10;
    
    // Destination safety base score
    const destinationScores = {
        'iceland': 9.5,
        'japan': 9.0,
        'portugal': 8.5,
        'thailand': 7.5,
        'morocco': 6.0,
        'india': 5.5,
        'brazil': 6.5,
        'egypt': 5.0
    };
    
    const destinationScore = destinationScores[assessmentData.destination] || 7.0;
    score += destinationScore * 0.4;
    
    // Experience bonus
    const experienceBonus = assessmentData.experience * 0.5;
    score += experienceBonus;
    
    // Accommodation safety
    const accommodationScores = {
        'hotel': 1.5,
        'hostel': 1.0,
        'airbnb': 0.8
    };
    score += accommodationScores[assessmentData.accommodation] || 1.0;
    
    // Safety devices bonus
    score += assessmentData.safetyDevices.length * 0.3;
    
    // Cap the score
    safetyScore = Math.min(score, maxScore);
    
    // Display the score
    displaySafetyScore(safetyScore);
}

function displaySafetyScore(score) {
    const scoreElement = document.getElementById('safety-score');
    const scoreDisplay = Math.round(score * 10) / 10;
    
    // Animate the score
    anime({
        targets: { value: 0 },
        value: scoreDisplay,
        duration: 2000,
        easing: 'easeOutQuart',
        update: function(anim) {
            scoreElement.textContent = Math.round(anim.animatables[0].target.value * 10) / 10;
        },
        complete: function() {
            scoreElement.textContent = scoreDisplay;
            showScoreInterpretation(score);
        }
    });
    
    // Reset the assessment interface
    setTimeout(() => {
        document.getElementById('assessment-questions').classList.add('hidden');
        document.getElementById('assessment-container').classList.remove('hidden');
    }, 3000);
}

function showScoreInterpretation(score) {
    let interpretation = '';
    let color = '';
    
    if (score >= 8.5) {
        interpretation = 'Excellent! You\'re well-prepared for safe travel.';
        color = '#6B8E5A';
    } else if (score >= 7.0) {
        interpretation = 'Good preparation! Consider a few additional safety measures.';
        color = '#D4A574';
    } else {
        interpretation = 'More preparation recommended. Check our safety resources.';
        color = '#C67B5C';
    }
    
    // Create interpretation element
    const interpElement = document.createElement('div');
    interpElement.className = 'text-center mt-4 p-4 rounded-lg';
    interpElement.style.backgroundColor = color + '20';
    interpElement.style.border = `2px solid ${color}`;
    interpElement.innerHTML = `
        <p class="font-semibold" style="color: ${color}">${interpretation}</p>
    `;
    
    document.getElementById('assessment-container').appendChild(interpElement);
    
    // Remove after 5 seconds
    setTimeout(() => {
        interpElement.remove();
    }, 5000);
}

// Smooth scrolling functions
function scrollToCommunity() {
    const communitySection = document.querySelector('#community-section') || document.querySelector('.safety-card:last-child');
    if (communitySection) {
        communitySection.scrollIntoView({ behavior: 'smooth' });
    } else {
        window.location.href = 'community.html';
    }
}

// Emergency SOS functionality
function initializeEmergencySOS() {
    const emergencyButtons = document.querySelectorAll('.emergency-btn');
    emergencyButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            showEmergencyModal();
        });
    });
}

function showEmergencyModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md mx-4">
            <h3 class="text-2xl font-bold text-error-coral mb-4">Emergency SOS</h3>
            <p class="text-charcoal mb-6">This will contact emergency services and your trusted contacts with your location.</p>
            <div class="flex gap-4">
                <button onclick="activateSOS()" class="flex-1 bg-error-coral text-white py-3 rounded-lg font-semibold">
                    Activate SOS
                </button>
                <button onclick="closeEmergencyModal()" class="flex-1 border border-charcoal text-charcoal py-3 rounded-lg font-semibold">
                    Cancel
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function closeEmergencyModal() {
    const modal = document.querySelector('.fixed.inset-0');
    if (modal) {
        modal.remove();
    }
}

function activateSOS() {
    // Simulate SOS activation
    alert('Emergency SOS activated! Local authorities and your trusted contacts have been notified with your location.');
    closeEmergencyModal();
}

// Initialize emergency functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeEmergencySOS();
});

// Community review system
function initializeCommunityReviews() {
    const reviews = [
        {
            name: 'Sarah M.',
            location: 'Tokyo, Japan',
            rating: 5,
            time: '2 hours ago',
            avatar: 'S',
            color: '#C4704A',
            text: 'The subway safety tips here were spot on! Always use the women-only cars during rush hour.'
        },
        {
            name: 'Maria L.',
            location: 'Reykjavik, Iceland',
            rating: 5,
            time: '5 hours ago',
            avatar: 'M',
            color: '#6B8E5A',
            text: 'Iceland is incredibly safe! Even walking alone at night felt completely secure.'
        },
        {
            name: 'Aisha K.',
            location: 'Marrakech, Morocco',
            rating: 3,
            time: '1 day ago',
            avatar: 'A',
            color: '#D4A574',
            text: 'Dress conservatively and book female guides through verified agencies. The souks are amazing but overwhelming!'
        }
    ];
    
    return reviews;
}

// Safety alert system
function initializeSafetyAlerts() {
    const alerts = [
        {
            type: 'High',
            message: 'Increased harassment reports in Cairo',
            color: '#C67B5C'
        },
        {
            type: 'Medium',
            message: 'Transportation strikes in Paris',
            color: '#D4A574'
        }
    ];
    
    return alerts;
}

// Safe destinations data
function initializeSafeDestinations() {
    const destinations = [
        {
            name: 'Iceland - Reykjavik',
            score: 9.8,
            color: '#6B8E5A'
        },
        {
            name: 'Japan - Tokyo',
            score: 9.5,
            color: '#6B8E5A'
        },
        {
            name: 'Portugal - Lisbon',
            score: 9.2,
            color: '#6B8E5A'
        }
    ];
    
    return destinations;
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Export functions for use in other pages
window.SafelyApp = {
    initializeParticleBackground,
    initializeTypedText,
    initializeTrendChart,
    initializeScrollAnimations,
    initializeSafetyAssessment,
    initializeEmergencySOS,
    initializeCommunityReviews,
    initializeSafetyAlerts,
    initializeSafeDestinations,
    startAssessment,
    showQuestion,
    nextQuestion,
    previousQuestion,
    calculateSafetyScore,
    scrollToCommunity,
    debounce,
    throttle
};