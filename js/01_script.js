//example-1

document.getElementById('changetextbutton').addEventListener('click', function () {
    let paragraph = document.getElementById('myPara');
    paragraph.innerText = "this para is changed now !!!"

});

//example-2

document
    .getElementById('highlightFirstCity')
    .addEventListener('click', function () {
        let citieslist = document.getElementById('citiesList');
        citieslist.firstElementChild.classList.add('highlight')
    });

//example-3

document.getElementById('changeOrder')
    .addEventListener('click', function () {
        let coffeeType = document.getElementById('coffeeType');
        coffeeType.textContent = "espresso";
        coffeeType.style.backgroundColor = "brown";
        coffeeType.style.padding = "5px";
    })

//example-4

document
    .getElementById('addnewitem')
    .addEventListener('click', function () {
        let newitem = document.createElement("li");
        newitem.textContent = "coffee";

        document.getElementById('shoppinglist').appendChild(newitem);

    })

//example-5

document
    .getElementById('removelasttask')
    .addEventListener('click', function () {
        let tasklist = document.getElementById("tasklist");
        tasklist.lastElementChild.remove();


    });







