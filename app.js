var suUsername   = document.getElementById("suUsername");
var suEmail      = document.getElementById("suEmail");
var suPassword   = document.getElementById("suPassword");
var loginUsername = document.getElementById("loginUsername");
var loginPassword = document.getElementById("loginPassword");

function signup(e) {
  e.preventDefault();
  if (!suUsername || !suEmail || !suPassword) 
    return;

  var user = suUsername.value.trim();
  var email = suEmail.value.trim();
  var pass = suPassword.value.trim();

  if (!user || !email || !pass) 
    return alert("Please fill all fields!");

  localStorage.setItem("user", JSON.stringify({ user, email, pass }));
  alert("Signup Successful!");
  location.href = "login.html"; 
}

function login(e) {
  e.preventDefault();
  if (!loginUsername || !loginPassword) 
    return;

  var saved = JSON.parse(localStorage.getItem("user"));
  if (!saved)
     return alert("No user found. Please Signup first!");

  if (loginUsername.value === saved.email && loginPassword.value === saved.pass)
 {
    localStorage.setItem("loggedIn", "true");
    alert("Login Successful!");
    location.href = "index.html";
  } else {
    alert("Incorrect Username or Password!");
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  alert("Logged Out!");
  location.href = "login.html";
}

if (location.pathname === "/index.html") {
  if (localStorage.getItem("loggedIn") !== "true") location.href = "login.html";
}

var signupForm = document.getElementById("signupForm");
var loginForm  = document.getElementById("loginForm");
var logoutBtn  = document.getElementById("logoutBtn");

if (signupForm)
  signupForm.addEventListener("submit", signup);
if (loginForm)
  loginForm.addEventListener("submit", login);
if (logoutBtn)
  logoutBtn.addEventListener("click", logout);

if (document.getElementById("postForm")) {
  var savedUser = JSON.parse(localStorage.getItem("user"));
  var container = document.querySelector(".container");

  var topBar = document.createElement("div");
  topBar.className = "top-bar";

  var welcome = document.createElement("div");
  welcome.textContent = "Welcome, " + savedUser.user;
  welcome.style.fontWeight = "600";

  var logoutButton = document.createElement("button");
  logoutButton.textContent = "Logout";
  logoutButton.onclick = logout;

  topBar.appendChild(welcome);
  topBar.appendChild(logoutButton);

  container.prepend(topBar);
}

var postForm = document.getElementById("postForm");
var titleInput = document.getElementById("title");
var contentInput = document.getElementById("content");
var postsContainer = document.getElementById("postsContainer");
var selectedPhoto = null;
var searchInput = document.getElementById("searchInput");

if (searchInput && savedUser) searchInput.value = savedUser.user;

document.getElementById("photoBtn").addEventListener("click", function () {
  document.getElementById("photoInput").click();
});
document.getElementById("photoInput").addEventListener("change", function (e) {
  selectedPhoto = e.target.files[0] || null;
});

var emojiToggleBtn = document.getElementById("emojiToggleBtn");
var emojiPicker = document.getElementById("emojiPicker");

emojiToggleBtn.addEventListener("click", function () {
  emojiPicker.style.display = emojiPicker.style.display === 'block' ? 'none' : 'block';
});

emojiPicker.addEventListener("click", function (e) {
  if (e.target.tagName === 'SPAN') {
    var emoji = e.target.textContent;
    var cursorPos = contentInput.selectionStart;
    var textBefore = contentInput.value.substring(0, cursorPos);
    var textAfter = contentInput.value.substring(cursorPos);
    contentInput.value = textBefore + emoji + textAfter;
    contentInput.focus();
    contentInput.selectionEnd = cursorPos + emoji.length;
  }
});

document.addEventListener("click", function (e) {
  if (!emojiPicker.contains(e.target) && e.target.id !== "emojiToggleBtn")
    emojiPicker.style.display = "none";
});

postForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var title = titleInput.value.trim();
  var content = contentInput.value.trim();

  if (!title || !content)
    return Swal.fire("Error", "Please enter title and content!", "error");

  var postDiv = document.createElement("div");
  postDiv.className = "post";
  postDiv.innerHTML = "<h3>" + title + "</h3><p>" + content + "</p>";

  if (selectedPhoto) {
    var img = document.createElement("img");
    img.src = URL.createObjectURL(selectedPhoto);
    img.style.maxWidth = "300px";
    img.style.marginTop = "10px";
    postDiv.appendChild(img);
  }

  var actionsDiv = document.createElement("div");
  actionsDiv.className = "actions";

  var deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑 Delete";
  deleteBtn.className = "action-btn";
  deleteBtn.onclick = function () {
    Swal.fire({
      title: "Delete Post?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete"
    }).then((result) => {
      if (result.isConfirmed) {
        postDiv.remove();
        Swal.fire("Deleted!", "Post removed", "success");
      }
    });
  };

  var editBtn = document.createElement("button");
  editBtn.textContent = "✏ Edit";
  editBtn.className = "action-btn";
  editBtn.onclick = function () {
    Swal.fire({
      title: "Edit Post",
      input: "textarea",
      inputValue: content,
      showCancelButton: true,
      confirmButtonText: "Save"
    }).then(res => {
      if (res.isConfirmed && res.value.trim() !== "") {
        postDiv.querySelector("p").textContent = res.value;
        Swal.fire("Updated!", "Post edited", "success");
      }
    });
  };

  var likeBtn = document.createElement("button");
  likeBtn.textContent = "👍 Like (0)";
  likeBtn.className = "action-btn";
  var likeCount = 0;
  likeBtn.onclick = function () {
    likeCount++;
    likeBtn.textContent = "👍 Like (" + likeCount + ")";
  };

  var commentBtn = document.createElement("button");
  commentBtn.textContent = "💬 Comment";
  commentBtn.className = "action-btn";
  commentBtn.onclick = function () {
    Swal.fire({
      title: "Add Comment",
      input: "text",
      showCancelButton: true,
    }).then(res => {
      if (res.isConfirmed && res.value.trim() !== "") {
        var commentP = document.createElement("p");
        commentP.textContent = "💬 " + res.value;
        commentP.style.marginLeft = "10px";
        postDiv.appendChild(commentP);
      }
    });
  };

  actionsDiv.appendChild(editBtn);
  actionsDiv.appendChild(deleteBtn);
  actionsDiv.appendChild(likeBtn);
  actionsDiv.appendChild(commentBtn);
  postDiv.appendChild(actionsDiv);

  postsContainer.prepend(postDiv);

  postForm.reset();
  selectedPhoto = null;

  Swal.fire("Success", "Post added successfully!", "success");
});

var modeToggle = document.getElementById("modeToggle");

(function () {
  var savedMode = localStorage.getItem("mode");
  if (savedMode === "dark") {
    document.body.classList.add("dark");
  }
})();

if (modeToggle) {
  modeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("mode", "dark");
    } else {
      localStorage.setItem("mode", "light");
    }
  });
}
