const bookForm = document.getElementById('bookForm');
const courseForm = document.getElementById("courseForm");
const courseBtn = document.getElementById('courseBtn');
const cancelBtn = document.getElementById('cancelBtn');
let editId = null;  // id of the course we are editing now

// sends the request and shows the error if there is one
async function send(url, method, body) {
  const msg = document.getElementById('msg');
  msg.textContent = '';
  try {
    const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json();
    if (!res.ok) {
      msg.textContent = data.message;
      return null;
    }
    return data;
  } catch (err) {
      msg.textContent = 'cant reach the server';
      return null
  }
}

function makeButton(text, onClick) {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.onclick = onClick;
    return btn;
}

// makes one row from array of values and buttons
function addRow(table, values, buttons){
  const row = table.insertRow();
  values.forEach(v => {
    row.insertCell().textContent = v;
  });
  row.insertCell().append(...buttons);
}

async function loadBooks() {
  const books = await send('/books', 'GET');
  if (!books) return;
  const table = document.getElementById('booksTable');
  table.innerHTML = '';
  books.forEach(book => {
      const del = makeButton('Delete', async () => {
          if (await send('/books/' + book._id, 'DELETE')) loadBooks();
      });
      addRow(table, [book.title, book.author, book.available ? 'yes' : 'no'], [del]);
  });
}

async function loadCourses() {
    const courses = await send('/courses', 'GET');
    if(!courses) return;
    const table = document.getElementById('coursesTable');
    table.innerHTML = '';
    courses.forEach(c => {
      const edit = makeButton('Edit', () => startEdit(c));
      const del = makeButton('Delete', async () => {
        if (await send('/courses/' + c._id, 'DELETE')) {
          if (editId == c._id) stopEdit();
          loadCourses();
        }
      });
      addRow(table, [c.title, c.description, c.instructor, c.price, c.category, c.studentsEnrolled], [edit, del]);
    });
}

// put the course data in the form to edit it
function startEdit(c) {
  editId = c._id;
  ['title', 'description', 'instructor', 'price', 'category', 'studentsEnrolled'].forEach(f => {
    courseForm.elements[f].value = c[f];
  });
  courseBtn.textContent = 'Save changes';
  cancelBtn.hidden = false;
}

function stopEdit(){
  editId = null;
  courseForm.reset();
  courseBtn.textContent = 'Add course';
  cancelBtn.hidden = true;
}
cancelBtn.onclick = stopEdit;

bookForm.onsubmit = async (e) => {
  e.preventDefault();
  const f = bookForm.elements;
  const added = await send('/books', 'POST', {
    title: f.title.value,
    author: f.author.value,
    available: f.available.checked
  });
  if (added) {
      bookForm.reset();
      loadBooks();
  }
};

courseForm.onsubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(courseForm));
    data.price = Number(data.price);
    data.studentsEnrolled = Number(data.studentsEnrolled);  // empty becomes 0

    const ok = editId
      ? await send('/courses/' + editId, 'PUT', data)
      : await send('/courses', 'POST', data);
    if (ok) {
      stopEdit();
      loadCourses();
    }
};

// one after the other so the error msg dont get cleared
async function start() {
  await loadBooks();
  await loadCourses();
}
start();
