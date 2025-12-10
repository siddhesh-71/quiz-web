// global varible
var selectSubjectEl = document.querySelector("#select-subject-el");
var startQuizeBtn = document.querySelector(".start-quize-btn");
var brandCode = sessionStorage.getItem("brandCode");
var allSubject = [];
//reading subject from localstorage

if(localStorage.getItem(brandCode+"_allSubject") != null){
    allSubject = JSON.parse(localStorage.getItem(brandCode+"_allSubject"));
    allSubject.forEach((subject,index)=>{
        selectSubjectEl.innerHTML += `
        <option>${subject.subjectName}</option>
        `;
    })
}

startQuizeBtn.onclick = function(){
    if(selectSubjectEl.value != "choose subject"){
       var subject =  selectSubjectEl.value;
       sessionStorage.setItem("subject",subject);
        window.location = "../quiz/quiz.html";
    }else{
        swal("Select Subject !", "please select subject first", "warning"); 
    }
}