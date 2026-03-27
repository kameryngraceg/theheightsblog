// Post 1
let likes1 = 0;
document.querySelectorAll('.like-btn')[0].addEventListener('click', () => {
  likes1++;
  document.querySelectorAll('.like-btn')[0].textContent = `❤️ ${likes1}`;
});

function addComment() {
  const input = document.getElementById('comment-input');
  const list = document.getElementById('comment-list');
  if(input.value.trim() !== "") {
    const comment = document.createElement('p');
    comment.textContent = input.value;
    list.appendChild(comment);
    input.value = "";
  }
}

// Post 2
let likes2 = 0;
document.querySelectorAll('.like-btn')[1].addEventListener('click', () => {
  likes2++;
  document.querySelectorAll('.like-btn')[1].textContent = `❤️ ${likes2}`;
});

function addComment2() {
  const input = document.getElementById('comment-input2');
  const list = document.getElementById('comment-list2');
  if(input.value.trim() !== "") {
    const comment = document.createElement('p');
    comment.textContent = input.value;
    list.appendChild(comment);
    input.value = "";
  }
}
