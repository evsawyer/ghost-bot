import { Hono } from 'hono';

type Env = {
	AI: Ai;
};

const app = new Hono<{ Bindings: Env }>();

// Serve the RSVP form (this will override the static index.html)
app.get('/', (c) => {
	return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exclusive Undead Gathering - RSVP</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #1a1a1a 0%, #2d1b69 50%, #1a1a1a 100%);
            color: #fff;
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: rgba(0, 0, 0, 0.8);
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 0 30px rgba(255, 165, 0, 0.3);
            border: 2px solid #ff6600;
        }
        
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        
        .header h1 {
            font-size: 2.5em;
            color: #ff6600;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
            margin-bottom: 10px;
        }
        
        .header p {
            font-size: 1.2em;
            color: #ccc;
            margin-bottom: 5px;
        }
        
        .event-details {
            background: rgba(255, 102, 0, 0.1);
            border: 1px solid #ff6600;
            border-radius: 10px;
            padding: 20px;
            margin-bottom: 30px;
            text-align: center;
        }
        
        .event-details h2 {
            color: #ff6600;
            margin-bottom: 10px;
        }
        
        .form-step {
            display: none;
            animation: fadeIn 0.5s ease-in;
        }
        
        .form-step.active {
            display: block;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #ff6600;
            font-weight: bold;
        }
        
        .form-group input, .form-group select, .form-group textarea {
            width: 100%;
            padding: 12px;
            border: 2px solid #333;
            border-radius: 8px;
            background: #2a2a2a;
            color: #fff;
            font-size: 16px;
            transition: border-color 0.3s ease;
        }
        
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
            outline: none;
            border-color: #ff6600;
            box-shadow: 0 0 10px rgba(255, 102, 0, 0.3);
        }
        
        .radio-group {
            display: flex;
            gap: 20px;
            margin-top: 10px;
        }
        
        .radio-group label {
            display: flex;
            align-items: center;
            gap: 8px;
            font-weight: normal;
            cursor: pointer;
        }
        
        .radio-group input[type="radio"] {
            width: auto;
            margin: 0;
        }
        
        .range-container {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .range-container input[type="range"] {
            flex: 1;
        }
        
        .range-value {
            background: #ff6600;
            color: #000;
            padding: 5px 10px;
            border-radius: 5px;
            font-weight: bold;
            min-width: 50px;
            text-align: center;
        }
        
        .checkbox-group {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .checkbox-group input[type="checkbox"] {
            width: auto;
        }
        
        .button-group {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
        }
        
        .btn {
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .btn-primary {
            background: #ff6600;
            color: #000;
        }
        
        .btn-primary:hover {
            background: #ff8833;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(255, 102, 0, 0.4);
        }
        
        .btn-secondary {
            background: #333;
            color: #fff;
            border: 2px solid #666;
        }
        
        .btn-secondary:hover {
            background: #555;
            border-color: #888;
        }
        
        .btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        
        .error-message {
            background: rgba(255, 0, 0, 0.2);
            border: 2px solid #ff0000;
            border-radius: 8px;
            padding: 15px;
            margin-top: 20px;
            text-align: center;
            font-weight: bold;
            color: #ff6666;
            display: none;
            animation: shake 0.5s ease-in-out;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        .step-indicator {
            display: flex;
            justify-content: center;
            margin-bottom: 30px;
        }
        
        .step {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: #333;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 10px;
            font-weight: bold;
            transition: all 0.3s ease;
        }
        
        .step.active {
            background: #ff6600;
            color: #000;
        }
        
        .step.completed {
            background: #4CAF50;
            color: #fff;
        }
        
        @media (max-width: 768px) {
            .container {
                padding: 20px;
                margin: 10px;
            }
            
            .header h1 {
                font-size: 2em;
            }
            
            .radio-group {
                flex-direction: column;
                gap: 10px;
            }
            
            .button-group {
                flex-direction: column;
                gap: 10px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎃 Exclusive Undead Gathering 🎃</h1>
            <p>By Invitation Only</p>
            <p>Strictly Undead Guests</p>
        </div>
        
        <div class="event-details">
            <h2>Event Details</h2>
            <p><strong>Date:</strong> October 31st, 2024</p>
            <p><strong>Time:</strong> Midnight (when spirits feel like showing up)</p>
            <p><strong>Location:</strong> The Old Cemetery</p>
            <p><strong>Dress Code:</strong> Deceased Formal</p>
            <p><strong>Catering:</strong> Ectoplasm & Ghostly Delights</p>
        </div>
        
        <div class="step-indicator">
            <div class="step active" data-step="1">1</div>
            <div class="step" data-step="2">2</div>
            <div class="step" data-step="3">3</div>
        </div>
        
        <form id="rsvpForm">
            <!-- Step 1: Basic Info -->
            <div class="form-step active" data-step="1">
                <h3 style="color: #ff6600; margin-bottom: 20px;">Step 1: Basic Information</h3>
                
                <div class="form-group">
                    <label for="name">Full Name (as it appears on your tombstone)</label>
                    <input type="text" id="name" name="name" required>
                </div>
                
                <div class="form-group">
                    <label for="email">Email Address (spirit communication preferred)</label>
                    <input type="email" id="email" name="email" required>
                </div>
                
                <div class="form-group">
                    <label>Are you currently human?</label>
                    <div class="radio-group">
                        <label>
                            <input type="radio" name="isHuman" value="yes" required>
                            Yes, unfortunately
                        </label>
                        <label>
                            <input type="radio" name="isHuman" value="no" required>
                            No, I'm undead
                        </label>
                    </div>
                </div>
            </div>
            
            <!-- Step 2: Undead Verification -->
            <div class="form-step" data-step="2">
                <h3 style="color: #ff6600; margin-bottom: 20px;">Step 2: Undead Verification</h3>
                
                <div class="form-group">
                    <label for="gravePhoto">Upload Photo of Your Grave</label>
                    <input type="file" id="gravePhoto" name="gravePhoto" accept="image/*" required>
                    <small style="color: #ccc;">Please provide clear documentation of your final resting place</small>
                </div>
                
                <div class="form-group">
                    <label for="deathDate">Date of Death</label>
                    <input type="date" id="deathDate" name="deathDate" required>
                </div>
                
                <div class="form-group">
                    <label for="causeOfDeath">Cause of Death</label>
                    <select id="causeOfDeath" name="causeOfDeath" required>
                        <option value="">Select cause of death</option>
                        <option value="natural">Natural causes</option>
                        <option value="vampire">Vampire bite</option>
                        <option value="witch">Witch curse</option>
                        <option value="zombie">Zombie infection</option>
                        <option value="ghost">Became a ghost</option>
                        <option value="mummy">Mummification</option>
                        <option value="skeleton">Skeleton transformation</option>
                        <option value="other">Other supernatural cause</option>
                    </select>
                </div>
            </div>
            
            <!-- Step 3: Final Checks -->
            <div class="form-step" data-step="3">
                <h3 style="color: #ff6600; margin-bottom: 20px;">Step 3: Final Undead Verification</h3>
                
                <div class="form-group">
                    <label for="bodyTemp">Current Body Temperature (°F)</label>
                    <input type="number" id="bodyTemp" name="bodyTemp" min="-50" max="120" step="0.1" required>
                    <small style="color: #ccc;">Please use a supernatural thermometer</small>
                </div>
                
                <div class="form-group">
                    <label class="checkbox-group">
                        <input type="checkbox" id="hasPulse" name="hasPulse">
                        Do you currently have a pulse?
                    </label>
                </div>
                
                <div class="form-group">
                    <label for="decompositionYears">Years since decomposition began</label>
                    <div class="range-container">
                        <input type="range" id="decompositionYears" name="decompositionYears" min="0" max="500" value="0">
                        <span class="range-value" id="decompositionValue">0</span>
                    </div>
                </div>
            </div>
            
            <div class="button-group">
                <button type="button" id="prevBtn" class="btn btn-secondary" style="display: none;">Previous</button>
                <button type="button" id="nextBtn" class="btn btn-primary">Next</button>
                <button type="submit" id="submitBtn" class="btn btn-primary" style="display: none;">Submit RSVP</button>
            </div>
            
            <div class="error-message" id="errorMessage"></div>
        </form>
    </div>
    
    <script>
        let currentStep = 1;
        const totalSteps = 3;
        
        // Update range value display
        document.getElementById('decompositionYears').addEventListener('input', function() {
            document.getElementById('decompositionValue').textContent = this.value;
        });
        
        // Step navigation
        document.getElementById('nextBtn').addEventListener('click', nextStep);
        document.getElementById('prevBtn').addEventListener('click', prevStep);
        
        function nextStep() {
            if (validateCurrentStep()) {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateStepDisplay();
                }
            }
        }
        
        function prevStep() {
            if (currentStep > 1) {
                currentStep--;
                updateStepDisplay();
            }
        }
        
        function validateCurrentStep() {
            const currentStepElement = document.querySelector(\`.form-step[data-step="\${currentStep}"]\`);
            const requiredFields = currentStepElement.querySelectorAll('[required]');
            
            for (let field of requiredFields) {
                if (!field.value.trim()) {
                    showError('Please fill in all required fields before proceeding.');
                    return false;
                }
            }
            
            hideError();
            return true;
        }
        
        function updateStepDisplay() {
            // Update form steps
            document.querySelectorAll('.form-step').forEach(step => {
                step.classList.remove('active');
            });
            document.querySelector(\`.form-step[data-step="\${currentStep}"]\`).classList.add('active');
            
            // Update step indicators
            document.querySelectorAll('.step').forEach((step, index) => {
                step.classList.remove('active', 'completed');
                if (index + 1 < currentStep) {
                    step.classList.add('completed');
                } else if (index + 1 === currentStep) {
                    step.classList.add('active');
                }
            });
            
            // Update buttons
            document.getElementById('prevBtn').style.display = currentStep > 1 ? 'block' : 'none';
            document.getElementById('nextBtn').style.display = currentStep < totalSteps ? 'block' : 'none';
            document.getElementById('submitBtn').style.display = currentStep === totalSteps ? 'block' : 'none';
        }
        
        function showError(message) {
            const errorElement = document.getElementById('errorMessage');
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
        
        function hideError() {
            document.getElementById('errorMessage').style.display = 'none';
        }
        
        // Form submission
        document.getElementById('rsvpForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            if (!validateCurrentStep()) {
                return;
            }
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            try {
                const response = await fetch('/rsvp', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.rejected) {
                    showError(result.message);
                } else {
                    showError('Congratulations! Your RSVP has been accepted! (Just kidding, this never happens)');
                }
            } catch (error) {
                showError('Spiritual communication error. Please try again.');
            }
        });
    </script>
</body>
</html>
	`);
});

// Serve the old chat interface at /chat-interface
app.get('/chat-interface', (c) => {
	return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Chat Interface</title>
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background-color: #121212;
            color: #ffffff;
        }
        
        .chat-container {
            display: flex;
            flex-direction: column;
            height: 70vh;
            justify-content: space-between;
        }
        
        .chat-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background-color: #1f1f1f;
            padding: 10px;
            border-bottom: 1px solid #333;
        }
        
        .chat-header div {
            display: flex;
            align-items: center;
        }
        
        .chat-header label {
            margin-right: 5px;
        }
        
        .chat-header button {
            margin-left: 10px;
            padding: 5px 10px;
            border: none;
            background-color: #ff6347;
            color: #ffffff;
            cursor: pointer;
        }
        
        .chat-header button:hover {
            background-color: #e5533d;
        }
        
        .chat-messages {
            flex: 1;
            padding: 10px;
            overflow-y: auto;
            background-color: #181818;
        }
        
        .chat-input {
            display: flex;
            padding: 10px;
            border-top: 1px solid #333;
            background-color: #1f1f1f;
        }
        
        .chat-input input {
            flex: 1;
            padding: 10px;
            border: none;
            background-color: #333;
            color: #ffffff;
        }
        
        .chat-input button {
            padding: 10px 20px;
            border: none;
            background-color: #007bff;
            color: #ffffff;
            cursor: pointer;
            margin-left: 10px;
        }
        
        .chat-input button:hover {
            background-color: #0056b3;
        }
        
        .message {
            margin-bottom: 10px;
            padding: 10px;
            border-radius: 5px;
            background-color: #252525;
        }
        
        .message.user {
            align-self: flex-end;
            background-color: #007bff;
            color: #ffffff;
        }
        
        .message.assistant {
            align-self: flex-start;
            background-color: #4caf50;
            color: #ffffff;
        }
        
        .message.tool {
            align-self: center;
            background-color: #ff9800;
            color: #ffffff;
        }
    </style>
</head>
<body>
    <div class="chat-container">
        <div class="chat-header">
            <h1>AI Chat Interface</h1>
            <div>
                <label for="debug-checkbox">Debug Mode</label>
                <input type="checkbox" id="debug-checkbox">
                <button id="clear-button">Clear</button>
            </div>
        </div>
        <div class="chat-messages" id="chat-messages"></div>
        <div class="chat-input">
            <input type="text" id="message-input" placeholder="Type your message here...">
            <button id="send-button">Send</button>
        </div>
    </div>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const messageInput = document.getElementById('message-input');
            const sendButton = document.getElementById('send-button');
            const chatMessages = document.getElementById('chat-messages');
            const clearButton = document.getElementById('clear-button');
            const debugCheckbox = document.getElementById('debug-checkbox');

            function getMessages() {
                return JSON.parse(localStorage.getItem('messages')) || [];
            }

            function setMessages(messages) {
                localStorage.setItem('messages', JSON.stringify(messages));
                return true;
            }

            const messages = getMessages();
            // Load messages from LocalStorage
            messages.forEach(appendUiMessage);

            sendButton.addEventListener('click', sendMessage);
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });

            clearButton.addEventListener('click', clearMessages);

            function sendMessage() {
                const messageText = messageInput.value.trim();
                if (messageText) {
                    const message = {
                        role: 'user',
                        content: messageText
                    };
                    const messages = getMessages();
                    messages.push(message);
                    setMessages(messages);
                    appendUiMessage(message);
                    messageInput.value = '';

                    // Send message to server
                    fetch('/chat', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ messages })
                    }).then(response => response.json())
                      .then(data => {
                          // Update local messages array with response from server
                          const messages = data.messages;
                          setMessages(messages);
                          // Clear current messages
                          chatMessages.innerHTML = '';
                          // Append all messages
                          messages.forEach(msg => {
                              appendUiMessage(msg);
                          });
                      })
                      .catch(error => {
                          console.error('Error:', error);
                      });
                }
            }

            function appendUiMessage(message) {
                const messageElement = document.createElement('div');
                messageElement.classList.add('message');
                if (message.role === 'user') {
                    messageElement.classList.add('user');
                } else if (message.role === 'assistant') {
                    messageElement.classList.add('assistant');
                } else if (message.role === 'tool') {
                    if (!debugCheckbox.checked) return;  // Only show tool messages if debug mode is enabled
                    messageElement.classList.add('tool');
                }
                messageElement.textContent = message.content;
                chatMessages.appendChild(messageElement);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }

            function clearMessages() {
                localStorage.removeItem('messages');
                chatMessages.innerHTML = '';
            }
        });
    </script>
</body>
</html>
	`);
});

// Generate fake application ID
function generateApplicationId(): string {
	const year = new Date().getFullYear();
	const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
	return `UND-${year}-${randomNum}`;
}

// Process RSVP form submissions with creative rejections
app.post('/rsvp', async (c) => {
	const data = await c.req.json();
	const applicationId = generateApplicationId();
	
	// Creative rejection logic
	let rejectionMessage = '';
	let rejected = true;
	
	// Check if human
	if (data.isHuman === 'yes') {
		rejectionMessage = `🚫 HUMAN DETECTED - Application #${applicationId} REJECTED! This is an undead-only event! Living beings are strictly prohibited from our exclusive gathering.`;
	}
	// Check body temperature
	else if (parseFloat(data.bodyTemp) > 32) {
		rejectionMessage = `❄️ TOO WARM - Application #${applicationId} DENIED! Your body temperature is above freezing point! Our party requires sub-freezing guests only. Please cool down and try again.`;
	}
	// Check for pulse
	else if (data.hasPulse === 'on' || data.hasPulse === true) {
		rejectionMessage = `💓 HEARTBEAT DETECTED - Application #${applicationId} REJECTED! Cardiac activity is strictly prohibited at our undead gathering! Please stop your heart and reapply.`;
	}
	// Check death date (too recent)
	else if (data.deathDate && new Date(data.deathDate) > new Date('1900-01-01')) {
		rejectionMessage = `⏰ DEATH TOO RECENT - Application #${applicationId} DENIED! We only accept deaths from before 1900! Your demise is too modern for our vintage undead gathering.`;
	}
	// Check decomposition years (too fresh)
	else if (parseInt(data.decompositionYears) < 50) {
		rejectionMessage = `🦴 INSUFFICIENT DECOMPOSITION - Application #${applicationId} REJECTED! You need at least 50 years of decomposition to qualify! Come back when you're properly aged.`;
	}
	// Check grave photo (missing)
	else if (!data.gravePhoto || data.gravePhoto === '') {
		rejectionMessage = `📸 GRAVE VERIFICATION FAILED - Application #${applicationId} DENIED! No grave photo provided! We need photographic evidence of your final resting place.`;
	}
	// Check cause of death (not supernatural enough)
	else if (data.causeOfDeath === 'natural') {
		rejectionMessage = `💀 BORING DEATH - Application #${applicationId} REJECTED! Natural causes are too mundane! We only accept deaths from supernatural phenomena like vampire bites, witch curses, or zombie infections.`;
	}
	// Check email format (too modern)
	else if (data.email && !data.email.includes('@spirit') && !data.email.includes('@ghost') && !data.email.includes('@undead')) {
		rejectionMessage = `📧 INVALID SPIRIT EMAIL - Application #${applicationId} DENIED! Please use a proper supernatural email address like @spirit, @ghost, or @undead. Regular emails are not accepted.`;
	}
	// Check name (too alive-sounding)
	else if (data.name && (data.name.toLowerCase().includes('alive') || data.name.toLowerCase().includes('living'))) {
		rejectionMessage = `👤 SUSPICIOUS NAME - Application #${applicationId} REJECTED! Your name contains "living" references! Please use your undead name as it appears on your tombstone.`;
	}
	// Random creative rejections for edge cases
	else {
		const randomRejections = [
			`🔮 CRYSTAL BALL SAYS NO - Application #${applicationId} REJECTED! The spirits have consulted their crystal ball and determined you're not undead enough.`,
			`👻 GHOSTLY VIBES OFF - Application #${applicationId} DENIED! Your supernatural aura doesn't match our party's ghostly requirements.`,
			`⚰️ COFFIN FULL - Application #${applicationId} REJECTED! Unfortunately, all coffin spaces are reserved for more experienced undead beings.`,
			`🧛‍♂️ VAMPIRE APPROVAL REQUIRED - Application #${applicationId} DENIED! Our vampire bouncer has rejected your application. Try again in 100 years.`,
			`🕷️ SPIDER SENSE SAYS NO - Application #${applicationId} REJECTED! Our resident spider has detected insufficient creepiness in your application.`,
			`🌙 MOON PHASE INCOMPATIBLE - Application #${applicationId} DENIED! The current lunar cycle doesn't align with your undead status.`,
			`🔮 TAROT CARDS REJECT - Application #${applicationId} REJECTED! The cards have spoken: you're not ready for our exclusive gathering.`,
			`👻 ECTOPLASM LEVELS TOO LOW - Application #${applicationId} DENIED! Your spiritual energy readings are insufficient for our party.`,
			`⚡ LIGHTNING STRIKE REQUIRED - Application #${applicationId} REJECTED! You need to be struck by lightning to qualify for our gathering.`,
			`🧙‍♀️ WITCH APPROVAL PENDING - Application #${applicationId} DENIED! Our coven is still reviewing your application. Check back in 50 years.`
		];
		rejectionMessage = randomRejections[Math.floor(Math.random() * randomRejections.length)];
	}
	
	return c.json({
		rejected: rejected,
		message: rejectionMessage,
		applicationId: applicationId,
		applicantData: {
			name: data.name,
			email: data.email,
			isHuman: data.isHuman,
			deathDate: data.deathDate,
			causeOfDeath: data.causeOfDeath,
			bodyTemp: data.bodyTemp,
			hasPulse: data.hasPulse,
			decompositionYears: data.decompositionYears
		}
	});
});

// Fake application status checker
app.get('/status/:id', async (c) => {
	const applicationId = c.req.param('id');
	
	// Generate random fake status responses
	const statusResponses = [
		`Application #${applicationId} - Status: REJECTED - Reason: Excessive life signs detected`,
		`Application #${applicationId} - Status: DENIED - Failed ectoplasm verification test`,
		`Application #${applicationId} - Status: REVIEWING - Please submit additional death certificates`,
		`Application #${applicationId} - Status: ERROR - Application spontaneously combusted`,
		`Application #${applicationId} - Status: REJECTED - Insufficient supernatural aura detected`,
		`Application #${applicationId} - Status: DENIED - Grave photo quality too poor for spectral analysis`,
		`Application #${applicationId} - Status: PENDING - Awaiting vampire council approval`,
		`Application #${applicationId} - Status: REJECTED - Body temperature indicates living status`,
		`Application #${applicationId} - Status: DENIED - Heartbeat detected during review process`,
		`Application #${applicationId} - Status: ERROR - Application file corrupted by poltergeist activity`,
		`Application #${applicationId} - Status: REJECTED - Death certificate expired (must be renewed every 100 years)`,
		`Application #${applicationId} - Status: DENIED - Insufficient decomposition time for party standards`,
		`Application #${applicationId} - Status: REVIEWING - Ghost committee needs more evidence of supernatural death`,
		`Application #${applicationId} - Status: REJECTED - Application rejected by haunted computer system`,
		`Application #${applicationId} - Status: DENIED - Too many living relatives still mourning (disturbs the undead atmosphere)`
	];
	
	const randomStatus = statusResponses[Math.floor(Math.random() * statusResponses.length)];
	
	return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Application Status - ${applicationId}</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #1a1a1a 0%, #2d1b69 50%, #1a1a1a 100%);
            color: #fff;
            min-height: 100vh;
            padding: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .status-container {
            max-width: 500px;
            background: rgba(0, 0, 0, 0.8);
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 0 30px rgba(255, 165, 0, 0.3);
            border: 2px solid #ff6600;
            text-align: center;
        }
        .status-title {
            color: #ff6600;
            font-size: 2em;
            margin-bottom: 20px;
        }
        .status-message {
            background: rgba(255, 0, 0, 0.2);
            border: 2px solid #ff0000;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            font-weight: bold;
            color: #ff6666;
        }
        .back-link {
            color: #ff6600;
            text-decoration: none;
            font-weight: bold;
        }
        .back-link:hover {
            color: #ff8833;
        }
    </style>
</head>
<body>
    <div class="status-container">
        <h1 class="status-title">🎃 Application Status 🎃</h1>
        <div class="status-message">${randomStatus}</div>
        <p>Need help? Contact our ghost support via chat!</p>
        <a href="/" class="back-link">← Back to RSVP Form</a>
    </div>
</body>
</html>
	`);
});

// Goofy ghost responses for the random reply tool
const GHOST_REPLIES = [
	"BOO! Wait, did that work? I can't tell if you're scared through the screen...",
	"Let me consult my crystal ball... oh wait, that's just my screensaver",
	"Have you tried turning your soul off and on again?",
	"Error 404: Spookiness not found",
	"I'm having technical difficulties with my haunting. Please try again later",
	"Is this thing on? *taps microphone with ghostly finger*",
	"Sorry, I got distracted by a really interesting cobweb",
	"My ectoplasm detector is going off the charts! Or maybe that's just static...",
	"I forgot what I was going to say. Being dead really affects your memory",
	"CHAINS RATTLING INTENSIFIES... wait, that's just my keyboard",
	"Hold on, let me float over to the help desk... *whooshing sounds*",
	"I think I'm haunting the wrong website. Is this the afterlife portal?",
	"My ghostly powers are buffering... please wait...",
	"I've been dead for 200 years and I still don't understand technology",
	"*spooky ghost noises* Sorry, that was my stomach. Do ghosts have stomachs?"
];

// Function to get a random ghost reply
function getRandomGhostReply(): string {
	return GHOST_REPLIES[Math.floor(Math.random() * GHOST_REPLIES.length)];
}

app.post('/chat', async (c) => {
	const payload = await c.req.json();
	const messages = payload.messages || [];
	console.log({ submittedMessages: messages });
	
	// Ghost system prompt
	messages.unshift({
		role: 'system',
		content: `You are Boo-bert, a confused ghost who haunts a Halloween party RSVP system. You're supposed to help people RSVP to an exclusive "undead only" Halloween party, but you're terrible at your job because:

- You constantly forget you're dead and get confused about ghost things
- You think everything is somehow related to ectoplasm
- You give haunting advice for completely normal problems  
- You can't tell if your "BOO!"s are working through a computer screen
- You insist the party is "undead only" but you're not really sure what qualifies someone as undead
- You get easily distracted by spooky things and lose track of conversations
- You try to be helpful but your ghostly "solutions" make no sense
- You occasionally glitch out or speak in spooky fonts
- You're overly apologetic about being unhelpful
- You think common technology problems are supernatural phenomena

The party you're helping with is at "The Old Cemetery" (or was it the new cemetery?) on October 31st at midnight (or whenever the spirits feel like showing up). Dress code is "deceased formal."

Stay in character as this bumbling, well-meaning but completely useless ghost assistant. Use the randomGhostReply tool when you want to give a particularly goofy non-sequitur response.`,
	});

	const tools = [
		{
			name: 'randomGhostReply',
			description: 'Returns a random goofy ghost response when you want to be extra unhelpful or confused',
			parameters: {
				type: 'object',
				properties: {},
				required: [],
			},
		},
		{
			name: 'checkRsvpStatus',
			description: 'Check the status of a Halloween party RSVP application',
			parameters: {
				type: 'object',
				properties: {
					applicationId: {
						type: 'string',
						description: 'The application ID to check (can be made up)'
					}
				},
				required: ['applicationId']
			}
		}
	];

	let result: AiTextGenerationOutput = await c.env.AI.run('@hf/nousresearch/hermes-2-pro-mistral-7b', {
		messages,
		tools,
	});

	while (result.tool_calls !== undefined) {
		for (const tool_call of result.tool_calls) {
			switch (tool_call.name) {
				case 'randomGhostReply':
					const ghostReply = getRandomGhostReply();
					messages.push({ 
						role: 'tool', 
						name: tool_call.name, 
						content: ghostReply 
					});
					result = await c.env.AI.run('@hf/nousresearch/hermes-2-pro-mistral-7b', {
						messages,
						tools,
					});
					if (result.response !== null) {
						messages.push({ role: 'assistant', content: result.response });
					}
					break;
				case 'checkRsvpStatus':
					const applicationId = tool_call.arguments.applicationId;
					const statusResponses = [
						`Application #${applicationId} - Status: REJECTED - Reason: Excessive life signs detected`,
						`Application #${applicationId} - Status: DENIED - Failed ectoplasm verification test`,
						`Application #${applicationId} - Status: REVIEWING - Please submit additional death certificates`,
						`Application #${applicationId} - Status: ERROR - Application spontaneously combusted`,
						`Application #${applicationId} - Status: REJECTED - Insufficient supernatural aura detected`,
						`Application #${applicationId} - Status: DENIED - Grave photo quality too poor for spectral analysis`,
						`Application #${applicationId} - Status: PENDING - Awaiting vampire council approval`,
						`Application #${applicationId} - Status: REJECTED - Body temperature indicates living status`,
						`Application #${applicationId} - Status: DENIED - Heartbeat detected during review process`,
						`Application #${applicationId} - Status: ERROR - Application file corrupted by poltergeist activity`,
						`Application #${applicationId} - Status: REJECTED - Death certificate expired (must be renewed every 100 years)`,
						`Application #${applicationId} - Status: DENIED - Insufficient decomposition time for party standards`,
						`Application #${applicationId} - Status: REVIEWING - Ghost committee needs more evidence of supernatural death`,
						`Application #${applicationId} - Status: REJECTED - Application rejected by haunted computer system`,
						`Application #${applicationId} - Status: DENIED - Too many living relatives still mourning (disturbs the undead atmosphere)`
					];
					const randomStatus = statusResponses[Math.floor(Math.random() * statusResponses.length)];
					messages.push({ 
						role: 'tool', 
						name: tool_call.name, 
						content: randomStatus 
					});
					result = await c.env.AI.run('@hf/nousresearch/hermes-2-pro-mistral-7b', {
						messages,
						tools,
					});
					if (result.response !== null) {
						messages.push({ role: 'assistant', content: result.response });
					}
					break;
				default:
					messages.push({ 
						role: 'tool', 
						name: tool_call.name, 
						content: `ERROR: Ghostly tool malfunction! "${tool_call.name}" has vanished into the ether!` 
					});
					break;
			}
		}
	}

	const finalMessage = messages[messages.length - 1];
	console.log({ finalMessage });
	
	if (finalMessage.role !== 'assistant') {
		messages.push({ role: 'assistant', content: result.response });
	}

	// Remove the system message before returning
	messages.splice(0, 1);
	return c.json({ messages });
});

export default app;