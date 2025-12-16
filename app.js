// Papar semua komen dengan format: Komen 1, Nama, Email, Komen
function displayComments(comments) {
  const container = document.getElementById('comments-container');
  container.innerHTML = "";

  comments.forEach((c, index) => {
    const box = document.createElement('div');
    box.classList.add('comment-box');

    box.innerHTML = `
      <h3>Komen ${index + 1}</h3>
      <p><b>Name:</b> ${c.name}</p>
      <p><b>Email:</b> ${c.email}</p>
      <p><b>Komen:</b> ${c.body}</p>
      <hr>
    `;

    container.appendChild(box);
  });
}

// Ambil data semua komen dari API
async function fetchComments() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/comments');
    const data = await res.json();

    console.log(data); // Semak data dalam console
    displayComments(data); // Papar semua komen (~500)
  } catch (err) {
    const container = document.getElementById('comments-container');
    container.innerHTML = "<p style='color:red;'>Maaf, data tidak dapat dimuatkan. Sila cuba lagi.</p>";
    console.error("Ralat:", err);
  }
}

// Panggil bila page load
fetchComments();
