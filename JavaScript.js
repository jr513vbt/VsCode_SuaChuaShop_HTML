       
function checkFormSearch(){
       var form_search = document.forms["form_search"];
       if (form_search.search_text.value.length>0){
              form_search.submit();
       }
}
function checkKey(event){
       var key = event.which ||event.keyCode;
       if(key ==13)
       doSearch();
}
function doSearch(){
       var frm=document.forms["frm-search"];
       if(frm.words.value.length>0)
              frm.submit();
}
function showSearch(){
       var url = new URL(window.location);
       var ws = url.searchParams.get("words");
       document.getElementById("searchDetail").innerHTML="<h1>Từ khóa tìm kiếm</h1> <b>"+ws+"</b>";
}

/*=========================================================*/

function checkEmail(email){
       var emailReg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
       if (emailReg.test(email.value) == false) {
              alert("Vui lòng nhập đúng email");
              email.focus();
              return false;
       }
       return true;
}
function checkPassword(password){
}
function checkFormLogin(form){
}
function checkFormRegister(form) {
}
function checkFormHotline(form) {


/* e't  o^  e't */


var nameReg = /^[a-zA-Z ]{2,}$/g;
       if (nameReg.test(removeAscent(form.name.value)) == false) {
              alert("Tên không được chứa kí tự đặc biệt\nVui lòng nhập lại tên của bạn...");
              form.name.focus();
              return false;
       }
       var emailReg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
       if (checkEmail(form.email) == false)
              return false;
       if (form.massage.value.length< 10){
              alert("Vui lòng không nhập phần nội dung liên hệ ít hơn 10 kí tự");
              form.massage.focus();
              return false;
       }
       return true;
}