// ===== Replace with your Firebase config =====
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Submit button
document.getElementById("submitBtn").addEventListener("click", postConfession);

// Post a confession
function postConfession() {
    const input = document.getElementById("confessionInput");
    const text = input.value.trim();
    if (!text) {
        alert("Please write something!");
        return;
    }

    db.collection("confessions").add({
        text: text,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
        input.value = "";
    });
}

// Load confessions in real-time
db.collection("confessions")
  .orderBy("timestamp", "desc")
  .onSnapshot(snapshot => {
      const list = document.getElementById("confessionList");
      list.innerHTML = "";
      snapshot.forEach(doc => {
          const div = document.createElement("div");
          div.className = "confession";
          div.textContent = doc.data().text;
          list.appendChild(div);
      });
  });
