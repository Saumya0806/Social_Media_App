// --- DOM Elements ---
const authModal = document.getElementById('auth-modal');
const registerForm = document.getElementById('register-form');
const appContainer = document.getElementById('app-container');
const submitPostBtn = document.getElementById('submit-post-btn');
const postImageInput = document.getElementById('post-image');
const imagePreviewArea = document.getElementById('image-preview');
const postsFeed = document.getElementById('posts-feed');
const logoutBtn = document.getElementById('logout-btn');

// --- Global State (For conceptual front-end demo) ---
let isAuthenticated = false;

// ===================================
// 1. REGISTER & LOGIN LOGIC
// ===================================

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    // *** BACKEND STEP 1: Send registration data to your Node.js server ***
    // const response = await fetch('/api/register', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ username, email, password })
    // });
    
    // *** For Demo: Simulate successful registration/login ***
    if (username && password) { // A real check would be `if (response.ok)`
        isAuthenticated = true;
        authModal.classList.remove('active');
        appContainer.classList.remove('hidden');
        document.querySelector('.user-profile span').textContent = `Hello, ${username}!`;
        // Load posts/friends here: loadFeed(); loadFriends();
        console.log('User registered/logged in successfully!');
    } else {
        alert('Registration/Login Failed (Demo)');
    }
});

logoutBtn.addEventListener('click', () => {
    isAuthenticated = false;
    appContainer.classList.add('hidden');
    authModal.classList.add('active');
    // *** BACKEND STEP 2: In a real app, you'd clear the JWT/session token here ***
});


// ===================================
// 2. POSTS (WHATS ON YOUR MIND) LOGIC
// ===================================

// Handle Image Upload/Preview (Dynamic Feature)
postImageInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreviewArea.innerHTML = `<img src="${e.target.result}" alt="Image Preview">`;
            imagePreviewArea.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    } else {
        imagePreviewArea.classList.add('hidden');
        imagePreviewArea.innerHTML = '';
    }
});

// Handle Post Submission
submitPostBtn.addEventListener('click', async () => {
    const postText = document.getElementById('post-text').value.trim();
    const postImage = postImageInput.files[0];

    if (!postText && !postImage) {
        alert("You must write some text or upload an image!");
        return;
    }

    // *** BACKEND STEP 3: Use FormData for text and file upload ***
    // const formData = new FormData();
    // formData.append('text', postText);
    // if (postImage) {
    //     formData.append('image', postImage);
    // }

    // *** For Demo: Create a new post element ***
    const newPost = createPostElement({
        username: document.querySelector('.user-profile span').textContent.replace('Hello, ', ''),
        content: postText,
        imageUrl: postImage ? URL.createObjectURL(postImage) : null, // Use temp URL for demo
        time: 'just now'
    });
    
    // Add the new post to the top of the feed
    postsFeed.prepend(newPost);
    
    // Clear the inputs
    document.getElementById('post-text').value = '';
    postImageInput.value = '';
    imagePreviewArea.classList.add('hidden');
    imagePreviewArea.innerHTML = '';
});


// Helper function to create a post DOM element
function createPostElement({ username, content, imageUrl, time }) {
    const article = document.createElement('article');
    article.classList.add('post');

    let imageHTML = '';
    if (imageUrl) {
        // *** This is how we ensure the image looks great on the screen (CSS: .post-image) ***
        imageHTML = `
            <div class="post-image-container">
                <img src="${imageUrl}" alt="Post Image" class="post-image">
            </div>
        `;
    }

    article.innerHTML = `
        <div class="post-header">
            <span class="post-username">${username}</span>
            <span class="post-time">${time}</span>
        </div>
        <p class="post-content">${content}</p>
        ${imageHTML}
        <div class="post-actions">
            <button class="like-btn">❤️ Like (0)</button>
            <button class="comment-btn">💬 Comment</button>
        </div>
    `;
    return article;
}

// ===================================
// 3. FRIENDS & MESSAGING (Conceptual)
// ===================================

function loadFriends() {
    // *** BACKEND STEP 4: Fetch friend list from server ***
    // const friends = await fetch('/api/friends');
    
    // For Demo: Logic to update the #friends-list ul element
}

function sendMessage(friendId, message) {
    // *** BACKEND STEP 5: Send message data to server, likely using WebSockets for real-time chat ***
    // socket.emit('sendMessage', { friendId, message });
}