

var bookmarkName = document.getElementById("bookmarkName")
var bookmarkURL = document.getElementById("bookmarkURL")
var closeBtn = document.getElementById("closeBtn")

var tableContent = document.getElementById("tableContent");

var visitBtns = document.getElementById("visitBtns")

var bookmarkList=[]

if (localStorage.getItem("bookmark") !=null) {
    bookmarkList= JSON.parse(localStorage.getItem("bookmark")) 
        display(bookmarkList)
        
    }
function subimet() {
  
  if (validName()==true && validURL()==true) {
    var bookmark = {
        name:bookmarkName.value,
        url:bookmarkURL.value
    }
    bookmarkList.push(bookmark)
    localStorage.setItem("bookmark",JSON.stringify(bookmarkList))
    display(bookmarkList)
      
}

}
// function visiturl() {
//     url:bookmarkURL.value
    
// }

   

function display() {
    var book =""
    for (let i= 0; i < bookmarkList.length; i++) {
       book+=`<tr>
    
       <td>${i+1}</td>
       <td>`+bookmarkList[i].name+`</td>
        <td>
        <a  href="${bookmarkList[i].url}"  class="btn btn-visit "> 
                     <i class="fa-solid fa-eye pe-2"> 
                     </i>Visit
                     </a>
                     
                    
             </td>
                 <td>
                  <button class="btn btn-delete pe-2" onclick="DeleteMark(${i})">
                    <i class="fa-solid fa-trash-can"></i>
                  Delete
               </button>
              </td>
   </tr>`
       
   }
       document.getElementById("tableContent").innerHTML =book;
       
   }

 function DeleteMark(markindex) {

    bookmarkList.splice(markindex ,1)
    localStorage.setItem("bookmark",JSON.stringify(bookmarkList))
    display(bookmarkList)
    
 }

 

//regex

 bookmarkName .addEventListener("blur",validName) 
 bookmarkURL .addEventListener("blur",validURL )

        function validName() {
            var regexName = /^\w{3,}(\s+\w+)*$/
    if (regexName.test(bookmarkName.value)==true) {
        
        bookmarkName.classList.add("is-valid")
        bookmarkName.classList.remove("is-invalid")
        return true
    }else{
        bookmarkName.classList.add("is-invalid")
        bookmarkName.classList.remove("is-valid")
        return false
    }
    
        }
            
       
        function validURL() {
            var regexName = /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/
    if (regexName.test(bookmarkURL.value)==true) {
        
        bookmarkURL.classList.add("is-valid")
        bookmarkURL.classList.remove("is-invalid")
        return true
    }else{
        bookmarkURL.classList.add("is-invalid")
        bookmarkURL.classList.remove("is-valid")
        return false
    }
            
        }
