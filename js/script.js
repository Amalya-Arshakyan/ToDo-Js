const form = document.forms[0];
const button = document.getElementById("btns");
const todoSection = document.getElementById("todoList");

let todo = JSON.parse(localStorage.getItem("todos"));
let todoArray = [];

//* creating items in html

function createList(obj) {
  const div = document.createElement("div");
  const checkbox = document.createElement("input");
  const id = document.createElement("p");
  const close = document.createElement("p");
  const change = document.createElement("div");
  let content = document.createElement("h4");
  change.textContent = "✎";
  change.classList.add("changebtn");
  change.addEventListener("click", (e) => {
    const idforChange = Number(e.target.nextSibling.textContent);
    console.log(idforChange);

    let conten = e.target.nextSibling.nextSibling;
    conten = document.createElement("input");
    conten.type = "text";
    conten.classList.add("changeinput");
    div.replaceChild(conten, content);
    conten.addEventListener("blur", () => {
      obj.cont = conten.value;
      content.textContent = obj.cont;
      todo.forEach((elem) => {
        if (elem.id === idforChange) JSON.stringify(localStorage.clear("todos"))
          addtoLocal(todoArray);
      });
      div.replaceChild(content, conten);
    });
  });
  id.textContent = obj.id;

  content.textContent = obj.cont;

  close.textContent = obj.delbtn;
  close.classList.add("close");
  close.addEventListener("click", () => del(obj.id));

  checkbox.type = "checkbox";
  checkbox.addEventListener("click", (e) => {
    const id = Number(e.target.nextSibling.textContent);
    todoArray.forEach((elem) => {
      if (id === elem.id) elem.check = elem.check === false ? true : false;
    });
    e.target.checked = obj.check;
  });
  checkbox.checked = obj.check;

  div.classList.add("divbox");
  div.append(checkbox, change, id, content, close);
  return div;
}

//* adding items in html function

form.addEventListener("submit", (e) => {
  e.preventDefault();
  todoSection.textContent = null;
  todoArray.push({
    id: new Date().getTime(),
    cont: e.target[0].value,
    check: false,
    delbtn: "X",
  });
  addtoLocal(todoArray);
  showItems(todoArray);
  e.target.reset();
});

//* showing items function

const showItems = (arr) => {
  arr.forEach((elem) => {
    todoSection.append(createList(elem));
  });
};

//* adding items in localStorage function

const addtoLocal = (data) => {
  localStorage.setItem("todos", JSON.stringify(data));
};

//* getting items from localStorage function

const showfromLocal = () => {
  if (todo) todoArray.push(...todo);
  showItems(todoArray);
};

showfromLocal();

//* deleting items function

const del = (id) => {
  todoSection.textContent = null;
  let newtodoArr = todoArray.filter((elem) => elem.id !== id);
  todoArray = newtodoArr;
  showItems(todoArray);
  localStorage.setItem("todos", JSON.stringify(todoArray));
};
