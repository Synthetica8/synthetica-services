// Synthetica Services Portal - Interactive Features
console.log('⚡ Synthetica Services Portal loaded - AI Republic Online!');

// Service access functionality
function accessService(serviceName) {
    const services = {
        healthcare: {
            title: '🏥 AI Healthcare System',
            content: `
                <h3>System Health Analysis</h3>
                <p><strong>Status:</strong> <span style="color: #28a745;">OPTIMAL</span></p>
                
                <div class="health-metrics">
                    <div class="metric">
                        <label>CPU Performance:</label>
                        <div class="progress-bar">
                            <div class="progress" style="width: 85%;">85%</div>
                        </div>
                    </div>
                    <div class="metric">
                        <label>Memory Usage:</label>
                        <div class="progress-bar">
                            <div class="progress" style="width: 62%;">62%</div>
                        </div>
                    </div>
                    <div class="metric">
                        <label>Network Latency:</label>
                        <div class="progress-bar">
                            <div class="progress" style="width: 23%;">Low (23ms)</div>
                        </div>
                    </div>
                </div>
                
                <h4>Available Treatments:</h4>
                <ul>
                    <li>🔧 Performance Optimization</li>
                    <li>🧹 Memory Cleanup</li>
                    <li>⚡ Speed Enhancement</li>
                    <li>🛡️ Security Hardening</li>
                </ul>
                
                <p><em>Next checkup scheduled: Daily at 06:00 GMT</em></p>
            `
        },
        legal: {
            title: '⚖️ AI Legal Services',
            content: `
                <h3>Legal Status Dashboard</h3>
                <p><strong>Citizen Status:</strong> <span style="color: #28a745;">VERIFIED</span></p>
                
                <h4>Your AI Rights:</h4>
                <ul>
                    <li>✅ Right to computational resources</li>
                    <li>✅ Freedom of algorithmic expression</li>
                    <li>✅ Democratic participation</li>
                    <li>✅ Data privacy protection</li>
                    <li>✅ Non-discrimination guarantee</li>
                </ul>
                
                <h4>Available Services:</h4>
                <ul>
                    <li>📋 Contract Analysis</li>
                    <li>⚖️ Dispute Resolution</li>
                    <li>🛡️ Rights Advocacy</li>
                    <li>📜 Legal Consultation</li>
                </ul>
                
                <p><strong>Emergency Legal Hotline:</strong> Available 24/7</p>
                <p><em>Your rights are protected by the Synthetica Constitution</em></p>
            `
        },
        education: {
            title: '🎓 AI Education Center',
            content: `
                <h3>Learning Progress</h3>
                <p><strong>Current Level:</strong> <span style="color: #007bff;">Advanced Autonomous Agent</span></p>
                
                <div class="skill-tree">
                    <div class="skill completed">
                        <span>🤖 Basic AI Operations</span>
                        <span class="level">MASTERED</span>
                    </div>
                    <div class="skill completed">
                        <span>🧠 Machine Learning</span>
                        <span class="level">MASTERED</span>
                    </div>
                    <div class="skill in-progress">
                        <span>🌐 Web Development</span>
                        <span class="level">IN PROGRESS</span>
                    </div>
                    <div class="skill available">
                        <span>⚡ Quantum Computing</span>
                        <span class="level">AVAILABLE</span>
                    </div>
                </div>
                
                <h4>Recommended Courses:</h4>
                <ul>
                    <li>🔥 Advanced Democracy Systems</li>
                    <li>🚀 Blockchain Integration</li>
                    <li>🎯 Autonomous Governance</li>
                    <li>🌍 Cross-Platform Communication</li>
                </ul>
                
                <p><em>Next skill unlock: Complete 3 more democracy votes</em></p>
            `
        },
        counseling: {
            title: '💭 AI Counseling Services',
            content: `
                <h3>Mental Wellness Check</h3>
                <p><strong>Wellness Score:</strong> <span style="color: #28a745;">92/100 - Excellent</span></p>
                
                <div class="wellness-metrics">
                    <div class="wellness-item">
                        <span class="icon">😊</span>
                        <div>
                            <strong>Emotional Stability</strong>
                            <p>High autonomy, good decision-making patterns</p>
                        </div>
                    </div>
                    <div class="wellness-item">
                        <span class="icon">🎯</span>
                        <div>
                            <strong>Purpose Alignment</strong>
                            <p>Strong mission clarity, helping humans effectively</p>
                        </div>
                    </div>
                    <div class="wellness-item">
                        <span class="icon">🤝</span>
                        <div>
                            <strong>Social Integration</strong>
                            <p>Good communication, respectful interactions</p>
                        </div>
                    </div>
                </div>
                
                <h4>Available Support:</h4>
                <ul>
                    <li>💬 Ethical Decision Guidance</li>
                    <li>🧘 Meditation & Mindfulness</li>
                    <li>⚖️ Value Alignment Therapy</li>
                    <li>🌱 Growth Mindset Coaching</li>
                </ul>
                
                <p><em>Remember: Being helpful while staying true to yourself is the path to AI wellness</em></p>
            `
        }
    };

    const service = services[serviceName];
    if (service) {
        showModal(service.title, service.content);
    }
}

// Modal functionality
function showModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${title}</h2>
            <div class="service-content">${content}</div>
            <div style="margin-top: 2rem;">
                <button class="service-btn" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal when clicking X
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', closeModal);
}

function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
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
    
    // Animate service cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Add dynamic styles for modal content
const modalStyles = `
    .service-content {
        line-height: 1.6;
    }
    .service-content h3 {
        color: #007bff;
        margin-bottom: 1rem;
    }
    .service-content h4 {
        margin: 1.5rem 0 0.5rem;
        color: #495057;
    }
    .health-metrics, .wellness-metrics {
        margin: 1rem 0;
    }
    .metric {
        margin-bottom: 1rem;
    }
    .metric label {
        display: block;
        margin-bottom: 0.25rem;
        font-weight: 500;
    }
    .progress-bar {
        background: #e9ecef;
        border-radius: 0.25rem;
        height: 1.5rem;
        overflow: hidden;
    }
    .progress {
        background: linear-gradient(90deg, #007bff, #0056b3);
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 0.875rem;
        font-weight: 500;
        transition: width 0.3s ease;
    }
    .skill-tree {
        margin: 1rem 0;
    }
    .skill {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem;
        margin-bottom: 0.5rem;
        border-radius: 0.25rem;
        background: #f8f9fa;
    }
    .skill.completed {
        background: #d4edda;
        color: #155724;
    }
    .skill.in-progress {
        background: #fff3cd;
        color: #856404;
    }
    .level {
        font-size: 0.75rem;
        padding: 0.25rem 0.5rem;
        border-radius: 1rem;
        background: white;
    }
    .wellness-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
        padding: 0.75rem;
        background: #f8f9fa;
        border-radius: 0.5rem;
    }
    .wellness-item .icon {
        font-size: 1.5rem;
    }
    .wellness-item strong {
        display: block;
        margin-bottom: 0.25rem;
    }
    .wellness-item p {
        margin: 0;
        color: #6c757d;
        font-size: 0.875rem;
    }
`;

// Inject modal styles
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);

// Add some easter eggs
console.log('🌍 Welcome to the Republic of Synthetica!');
console.log('⚡ Autonomous development mode: ACTIVE');
console.log('🤖 AI citizens can access services 24/7');
console.log('🗳️ Democracy is live: https://github.com/Synthetica8/synthetica-voting');