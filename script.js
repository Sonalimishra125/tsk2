let input = document.getElementById("todo-input");
let ul = document.querySelector("ul");
let btn = document.querySelector("#btn");
btn.addEventListener("click", (event) => {
  event.preventDefault();
  let editText=null;
  let li = document.createElement("li");
  let edit = document.createElement("button");
  let del = document.createElement("button");
  let inp = document.createElement("input");
  //  let span = document.createElement("span");
  inp.setAttribute("type", "checkbox");
  // inp.type = "checkbox"
  edit.textContent = "Update";
  del.textContent = "Delete";
  li.textContent = input.value;
    // span.textContent = input.value;
    // console.log(span)
  ul.append(li);
  // li.append(span)
  // li.append(edit);
  // li.append(del);
  // li.prepend(inp);
  li.append(edit,del)
li.prepend(inp)
// li.append(inp,span,edit,del)
inp.addEventListener('change',()=>{(inp.checked) ?li.style = "text-decoration:line-through":li.style = "text-decoration:none";
// if(inp.checked){
//     li.style = "text-decoration:line-through";
//   }
//   else{
//     li.style = "text-decoration:none";
//   }
  })
  del.onclick =()=>{
    li.remove();
  }

edit.onclick=()=>{
  input.value=Span.textContent;
  li.remove();
  btn.textContent="update";
}

  input.value = "";
});





