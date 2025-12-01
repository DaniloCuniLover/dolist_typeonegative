document.addEventListener('DOMContentLoaded', function () {
  const input = document.getElementById('textInput');
  const button = document.getElementById('addButton');
  const wrapper = document.getElementById('blocksWrapper');
  
  const savedNotes = JSON.parse(localStorage.getItem('notes')) || [];
  savedNotes.forEach(text => createNote(text));

  function createNote(text) {
    const newDiv = document.createElement('div');
    newDiv.className = 'centered-div';

    const span = document.createElement('span');
    span.textContent = text;

    // Кнопка редактирования
    const editBtn = document.createElement('button');
    editBtn.textContent = '✎';
    editBtn.className = 'edit-button';
    editBtn.onclick = () => {
      const inputEdit = document.createElement('input');
      inputEdit.type = 'text';
      inputEdit.value = span.textContent;
      inputEdit.className = 'edit-input';

      // Заменяем span на input
      newDiv.replaceChild(inputEdit, span);
      inputEdit.focus();

      // Сохраняем изменения при потере фокуса или нажатии Enter
      const saveChanges = () => {
        const newText = inputEdit.value.trim();
        if (newText !== '') {
          span.textContent = newText;
          updateNote(text, newText);
          text = newText; // обновляем локальную переменную
        }
        newDiv.replaceChild(span, inputEdit);
      };

      inputEdit.addEventListener('blur', saveChanges);
      inputEdit.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          saveChanges();
        }
      });
    };

    // Кнопка удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '✖';
    deleteBtn.className = 'delete-button';
    deleteBtn.onclick = () => {
      newDiv.remove();
      removeNote(text);
    };

    newDiv.appendChild(span);
    newDiv.appendChild(editBtn);
    newDiv.appendChild(deleteBtn);
    wrapper.appendChild(newDiv);
  }

  function addBlock() {
    const text = input.value.trim();
    if (text === '') return;

    createNote(text);
    saveNote(text);
    input.value = '';
  }

  function saveNote(text) {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.push(text);
    localStorage.setItem('notes', JSON.stringify(notes));
  }

  function removeNote(text) {
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes = notes.filter(note => note !== text);
    localStorage.setItem('notes', JSON.stringify(notes));
  }

  function updateNote(oldText, newText) {
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    const index = notes.indexOf(oldText);
    if (index !== -1) {
      notes[index] = newText;
      localStorage.setItem('notes', JSON.stringify(notes));
    }
  }

  button.addEventListener('click', addBlock);
  input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      addBlock();
    }
  });
});
