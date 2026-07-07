const inp = document.querySelector("#inp");
const addBtn = document.querySelector("#addBtn");
const ListContainer = document.querySelector(".to-do-body")

let listItems = [];
let idToEdit = 0;
let i = 1;

addBtn.addEventListener("click", (event) => {
    // Step 1: get the input text
    const currentInpText = inp.value;

    let listItemObject = {
        id: i,
        value: currentInpText
    };

    listItems.push(listItemObject);

    displayList(listItems);


    // Step 4: clear the input
    inp.value = "";

    i++;
})


function handleDeleteItem(event) {
    const idToDelete = event.target.getAttribute("data-id");
    listItems = listItems.filter((li)=>{
        return li.id != idToDelete;
    })
    displayList(listItems);
}
function handleEditItem(event) {
    idToEdit = event.target.getAttribute("data-id");
    displayList(listItems);
}
function handleCancelItem(event) {
    idToEdit = 0;
    displayList(listItems);
}


function handleSaveItem(event) {
    const editInput = document.querySelector("#editInput");

    const indexToUpdate = listItems.findIndex((item)=>{
        return item.id == idToEdit;
    });

    listItems[indexToUpdate].value = editInput.value;

    idToEdit = 0;
    displayList(listItems);
}


function displayList(listItems) {

    // clean the to-do-body
    ListContainer.innerHTML="";

    listItems.forEach((listItem) => {
        // Step 2: construct the list item element
        const listItemElement = document.createElement("div");
        listItemElement.classList.add("list-item");

        let listItemBody;
        const buttonContainer = document.createElement("div");

        if(idToEdit == listItem.id){
            listItemBody = document.createElement("input");
            listItemBody.value = listItem.value;
            listItemBody.id = "editInput";


            const saveButton = document.createElement("button");
            saveButton.innerText = "Save";
            saveButton.classList.add("save-btn")
            saveButton.setAttribute("data-id", listItem.id)
    
            const cancelButton = document.createElement("button");
            cancelButton.innerText = "Cancel";
            cancelButton.classList.add("cancel-btn")

            buttonContainer.appendChild(saveButton)
            buttonContainer.appendChild(cancelButton)    

            cancelButton.addEventListener("click", handleCancelItem)
            saveButton.addEventListener("click", handleSaveItem)    

        }else{
            listItemBody = document.createElement("p");
            listItemBody.innerText = listItem.value;

            const editButton = document.createElement("button");
            editButton.innerText = "Edit";
            editButton.classList.add("edit-btn")
            editButton.setAttribute("data-id", listItem.id)
    
            const deleteButton = document.createElement("button");
            deleteButton.innerText = "Delete";
            deleteButton.classList.add("delete-btn")
            deleteButton.setAttribute("data-id", listItem.id)

            buttonContainer.appendChild(editButton)
            buttonContainer.appendChild(deleteButton)    

            deleteButton.addEventListener("click", handleDeleteItem)
            editButton.addEventListener("click", handleEditItem)    
        }




        listItemElement.appendChild(listItemBody);
        listItemElement.appendChild(buttonContainer);
        // listItemElement.innerText = currentInpText;

        // step 3: add the element into the list body
        ListContainer.appendChild(listItemElement);

    });
}