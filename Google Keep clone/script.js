// user input data
function input(){
    const noteContainer = document.getElementById('note-container')
    const initialView = document.getElementById('initail-Veiw')
    let expandedView = document.getElementById('expanded-veiw')
    let mainNote = document.getElementById('noteBody')
    let title = document.getElementById('title')
    const closeBtn = document.getElementById('close-btn')

    return{
        noteContainer: noteContainer, 
        initialView : initialView,
        expandedView : expandedView,
        mainNote : mainNote,
        title : title,
        closeBtn : closeBtn,
    };

}
listOfNotes = []
//initail State how the front page look like initially. 
function initalState(expandedView){
    expandedView.style.display="none"
}
// Expand when clicked
function expandedState(initialView, expandedView, mainNote){
initialView.style.display = "none";
expandedView.style.display = "flex"
expandedView.style.flexDirection ="column"
// moving cursor to the mainNote
mainNote.focus();
}

//Reduce when not clicked
function reduceState(initialView, expandedView, title, mainNote){
initialView.style.display = "flex";
expandedView.style.display = "none";

//resetting values

title.value = '';
mainNote.value ='';
}

function createHtmlElement(title, mainNote){
    //create html element h2,p and div
    let noteTitle = document.createElement("h2");
    let notes = document.createElement("p");
    let noteBox = document.createElement("div");
    let titleSection = document.createElement("div")
    let uploadedIcons = uploadIcons()

    //adding input values to the html elements

    noteTitle.textContent = title;
    notes.innerText = mainNote;

    //creating a h2 container with a pin icon and 
    titleSection.appendChild(noteTitle);
    titleSection.appendChild(uploadedIcons[1]);

    //adding h2 and p it to the created div container
    noteBox.appendChild(titleSection);
    noteBox.appendChild(notes);
    noteBox.appendChild(uploadedIcons[0]);
    
    let noteList = document.getElementById('note-list')

    //  checking if the user input if it an empty string, if the use input is not an empty string it is appended to the noteBox to be displayed
    if(title.trim() ==="" && mainNote.trim() ==="" ){
    return;
    }
    else{
        noteList.appendChild(noteBox)
    }

    //creating a class for the added div so that we can syle it.

    noteBox.classList.add("note")
    titleSection.classList.add("title-section")
}

function uploadIcons(){
    // create a div container.
    let iconsDiv = document.createElement("div");

    //creating a list of icons needed.
    let listOfIcons = ["palette","add_alert","person_add","image","archive","more_vert"];

    // looping through the list so that each icon can be individually appended to an individual span, the span are then appeded to DIV container
    listOfIcons.forEach(icon => {
        // creating a spam to store icons
        let iconsSpan = document.createElement("span");
        iconsSpan.classList.add("material-symbols-outlined");
        iconsSpan.innerText = icon;
        iconsDiv.appendChild(iconsSpan);
    });

    //creating an extra icon  for pin.

    let titleSpan = document.createElement("span")
    titleSpan.classList.add("material-symbols-outlined");
    titleSpan.innerText = "keep"

    return [iconsDiv, titleSpan]
}
function save(title, mainNote){
    // putting title and main note in the empty note []
    listOfNotes.push([title,mainNote]);

    // saving then on local storage saving the updated list
    localStorage.setItem("notes",JSON.stringify(listOfNotes));
}

function loadNotes(){
    if(listOfNotes == null){
    listOfNotes = []
    };
    // getting the retriving list from the localstorage
    listOfNotes =  JSON.parse(localStorage.getItem("notes"));

    // looping though the retrived list of data to get each individual list data [title, mainNote]

    listOfNotes.forEach(listofNote =>{createHtmlElement(listofNote[0], listofNote[1])
    })
}

function clickAction(userInput){
// expand when click inital view.
userInput.initialView.addEventListener('click', () =>{
    expandedState(userInput.initialView, userInput.expandedView, userInput.mainNote);
});

// collapse when click anywhere outside the note container

document.addEventListener('click',(e) => {
    // asking the computer to check if the user clicked outside the note container and check if note container is currently expanded
    if(!userInput.noteContainer.contains(e.target) && userInput.expandedView.style.display === 'flex'){
        // telling computer to run the reduce funtion if that is the case.
       reduceState(userInput.initialView, userInput.expandedView ,userInput.title ,userInput.mainNote);
    }
});
// creating actions for when the close button is clicked
userInput.closeBtn.addEventListener('click', () =>{

    // saving use input
    save(userInput.title.value,userInput.mainNote.value);

    //creating html note
    createHtmlElement(userInput.title.value, userInput.mainNote.value);

    // activating reduced state
    reduceState(userInput.initialView, userInput.expandedView ,userInput.title ,userInput.mainNote);
});
}

function action(){
    //steop 1: getting user input and saving them on a variable called userInput
    const userInput = input();

    // step 2: setting the inital state of the page. (reduce state)
    initalState(userInput.expandedView);

    //step 3: loading saved note.
    loadNotes()

    // step 4: performing differenct actions in using the clickAction function.
    clickAction(userInput);

    //step 5: Saving data.
    save(userInput.title.value,userInput.mainNote.value)
}

action()