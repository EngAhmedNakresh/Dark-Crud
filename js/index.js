let Title = document.getElementById("Title");
let Price = document.getElementById("Price");
let Taxes = document.getElementById("Taxes");
let Ads = document.getElementById("Ads");
let Discount = document.getElementById("Discount");
let Count = document.getElementById("Count");
let Category = document.getElementById("Category");
let Total = document.getElementById("totalbt");
let Create = document.getElementById("Create");
let Search = document.getElementById("Search");
let temp = "";

function AddToTotal(){
    if(Price.value != "" && Price.value != 0 ){
        let TotalPrice = (+Price.value + +Taxes.value + +Ads.value) - +Discount.value
        Total.innerHTML = TotalPrice;
        
        Total.style.background = '#4CAF50';
    }else{
        Total.innerHTML = '';
        Total.style.background = '#ff6347';
    }
}



let place = [];
if(localStorage.Product != null){
    place = JSON.parse(localStorage.Product);
}else{
    place = [];
}

Create.onclick = function(){
    let product ={
        title: Title.value,
        Price: Price.value,
        Taxes: Taxes.value,
        Ads: Ads.value,
        Discount: Discount.value,
        Count: Count.value,
        Category: Category.value,
        Total: Total.innerHTML
    }
    if (Title.value.trim() == "" || Price.value.trim() == "" || Category.value.trim() == ""){
        swal.fire({
            title:"Sorry",
            icon:"error",
            text: "Inputs Data Can't Be Empty!",
            confirmButtonText: "Ok",
            background:"#1A1A2E",
            color:"white",
            confirmButtonColor:"#A020F0"
        })
    }else{
        if(product.Count > 1){
            for(let i =0; i<product.Count; i++){
                place.push(product);
            }
        }else{
            place.push(product);
        }
        localStorage.setItem("Product", JSON.stringify(place))
        clear()
        display()
    }

}

function clear(){
    Title.value = "";
    Price.value = "";
    Taxes.value = "";
    Ads.value = "";
    Discount.value = "";
    Count.value = "";
    Category.value = "";
    Total.innerHTML = "";
}


function display(){
    let table ="";

    for (let i = 0; i < place.length; i++) {
        table += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${place[i].title}</td>
                        <td>${place[i].Price}</td>
                        <td>${place[i].Taxes}</td>
                        <td>${place[i].Ads}</td>
                        <td>${place[i].Discount}</td>
                        <td>${place[i].Total}</td>
                        <td>${place[i].Category}</td>
                        <td class="d-flex gap-1 justify-content-center">
                            <button onclick='update(${i})' class="btn rounded-pill my-1 Update" id="Update">Update</button>
                            <button onclick='deleteData(${i})' class="btn rounded-pill my-1 Delete" id="Delete">Delete</button>
                        </td>
                    </tr>
        `
    }
    let DeleteAll = document.getElementById("DeleteAll")
    if(place.length > 0){
        DeleteAll.innerHTML = `
        <button onclick="deleteAll()" class="btn rounded-pill same same-2 w-100">Delete All(${place.length})</button>
        `
    }else{
        DeleteAll.innerHTML = "";
    }
    document.getElementById("tbody").innerHTML = table;
}
display()


function deleteData(i){
    place.splice(i,1);
    localStorage.Product = JSON.stringify(place);
    display()
}

function deleteAll(){
    localStorage.clear();
    place.splice(0);
    display()
}

function update(i){
    Title.value = place[i].title;
    Price.value = place[i].Price;
    Taxes.value = place[i].Taxes;
    Ads.value = place[i].Ads;
    Discount.value = place[i].Discount;
    Count.value = "";
    Category.value = place[i].Category;
    Total.innerHTML = place[i].Total;


    temp = i;

    document.getElementById("Update+").style.display = "block"
    document.getElementById("Create").style.display = "none"

    setTimeout( () => {
        window.scrollTo (0 , 0);
    },0)

}

function finalUpdate(temp){
    let product ={
        title: Title.value,
        Price: Price.value,
        Taxes: Taxes.value,
        Ads: Ads.value,
        Discount: Discount.value,
        Count: Count.value,
        Category: Category.value,
        Total: Total.innerHTML
    }

    place[temp] = product;
    localStorage.setItem("Product", JSON.stringify(place));

    
    document.getElementById("Update+").style.display = "none"
    document.getElementById("Create").style.display = "block"
    
    clear()
    display()
}

let mood = "Title";
function effectOnInput(id){

    if( id === "ByTitle"){
        mood = "Title";
        Search.placeholder = " Search By Title"
    }else{
        mood = "Category";
        Search.placeholder = " Search By Category"
    }
    Search.focus();

}

function DoSearch(value){

    let table ="";
    
    for (let i = 0; i < place.length; i++) {

        if(mood == "Title"){

            if( place[i].title.toLowerCase().includes(value.toLowerCase())){
                
                table += `
                <tr>
                <td>${i + 1}</td>
                <td>${place[i].title}</td>
                <td>${place[i].Price}</td>
                <td>${place[i].Taxes}</td>
                <td>${place[i].Ads}</td>
                <td>${place[i].Discount}</td>
                <td>${place[i].Total}</td>
                <td>${place[i].Category}</td>
                <td class="d-flex gap-1 justify-content-center">
                <button onclick='update(${i})' class="btn rounded-pill my-1 Update" id="Update">Update</button>
                <button onclick='deleteData(${i})' class="btn rounded-pill my-1 Delete" id="Delete">Delete</button>
                </td>
                </tr> `
            }
        }else{
            if( place[i].Category.toLowerCase().includes(value.toLowerCase())){
                
                table += `
                <tr>
                <td>${i + 1}</td>
                <td>${place[i].title}</td>
                <td>${place[i].Price}</td>
                <td>${place[i].Taxes}</td>
                <td>${place[i].Ads}</td>
                <td>${place[i].Discount}</td>
                <td>${place[i].Total}</td>
                <td>${place[i].Category}</td>
                <td class="d-flex gap-1 justify-content-center">
                <button onclick='update(${i})' class="btn rounded-pill my-1 Update" id="Update">Update</button>
                <button onclick='deleteData(${i})' class="btn rounded-pill my-1 Delete" id="Delete">Delete</button>
                </td>
                </tr> `
            }
        }
    }
    document.getElementById("tbody").innerHTML = table;
}

