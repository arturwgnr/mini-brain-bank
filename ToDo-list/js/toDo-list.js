//Getting elements
const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');

//Button function
function addTask() {

  if(inputBox.value === '') {
    alert('You must write something!')
  }

  else {
    //verify if the task is in the list 
    let taskExists = Array.from(listContainer.getElementsByTagName('li')).some(li => li.firstChild.textContent.trim().toLowerCase() === inputBox.value.trim().toLowerCase());

    if (taskExists) {
      alert('This task is already in the list!');
      return;
    }

    let liElement = document.createElement('li');
    liElement.innerHTML = inputBox.value.charAt(0).toUpperCase() + inputBox.value.slice(1);
    listContainer.appendChild(liElement);

    let span = document.createElement('span');
    span.innerHTML = '\u00d7';
    liElement.appendChild(span);
  }

  inputBox.value = '';
  saveData();
};

//transition (check & delete)
listContainer.addEventListener('click', (e) => {
  if(e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');

    saveData();

  } else if(e.target.tagName === 'SPAN') {
    e.target.parentElement.remove()

    saveData();
  }
}) 

//send with enter
inputBox.addEventListener('keydown', (event) => {
  if(event.key === 'Enter') {
    addTask();
  }
});

//saving data
function saveData() {
  localStorage.setItem('data', listContainer.innerHTML);
}

//showing data on the web
function showTask() {
  listContainer.innerHTML = localStorage.getItem('data');
};

showTask();
