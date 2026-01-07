alphabets = ["a", "b", "c", "d", "e", "f"];
elementsalphabets = [];

for (let c = 0; c < alphabets.length; c++) {
    elementsalphabets[c] = document.querySelector("#" + alphabets[c]);
}

let randint = Math.floor(Math.random() * 6 + 1)

targetp = document.createElement("p");
targetp.innerText = ":>";
targetp.style.fontSize = "1.5rem"
targetdiv = document.querySelector(`#id${randint}`)
targetdiv.appendChild(targetp);

targetp.style.color = "black";
targetp.style.position = "absolute";

targetp.hidden = true;


function avoidmouse(event) {
    event.target.classList.add("hovered");
    if (event.target.parentNode === targetdiv) {
        targetp.hidden = false;
    }
}

function returntoplace(event) {
    event.target.classList.remove("hovered");
    if (event.target.parentNode === targetdiv) {
        targetp.hidden = true;
    }
}

function addevent(elements) {
    for (let i = 0; i < elements.length; i++) {
        elements[i].addEventListener("mouseenter", avoidmouse);
        elements[i].addEventListener("mouseleave", returntoplace);
    }
}

addevent(elementsalphabets);




console.log(targetdiv.id);

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

let color = ["red", "yellow", "green", "blue", "indigo", "violet"];
shuffle(color);
let refdiv = document.querySelector("#refdiv");

function changeColor() {
    for (let z = 0; z < elementsalphabets.length; z++) {
        elementsalphabets[z].style.backgroundColor = color[z];
        if (elementsalphabets[z] === targetdiv.children[0]) {
            console.log(color[z])
            refdiv.style.backgroundColor = color[z];
        }
    }
}

function revertColor() {
    for (let z = 0; z < elementsalphabets.length; z++) {
        elementsalphabets[z].style.backgroundColor = "black";
    }
    refdiv.style.backgroundColor = "black";
}




let button = document.querySelector("button");
button.addEventListener("click", function() {
    changeColor();


    setTimeout(revertColor, 2000);
    button.disabled = true;
})


