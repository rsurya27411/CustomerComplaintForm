const form=document.querySelector("#form");
const fullName = document.querySelector("#full-name");
const email = document.querySelector("#email");
const orderNo = document.querySelector("#order-no");
const productCode = document.querySelector("#product-code");
const quantity = document.querySelector("#quantity");
const complaintsGroup= document.querySelector("#complaints-group");
const complaintDescription= document.querySelector("#complaint-description");
const solutionsGroup = document.querySelector("#solutions-group");
const solutionDescription= document.querySelector("#solution-description");
const messageBox = document.querySelector("#message-box");

function isValidFullName(fullName) {
  return fullName.value.trim() !== "";
}
function isValidEmail(emailInput) {
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }
function isValidOrderNo(orderNo) {
const ordernopat = /^2024\d{6}$/;
  return ordernopat.test(orderNo.value.trim());
}
function isValidProductCode(productCode) {
  const procodepat = /^[A-Za-z]{2}\d{2}-[A-Za-z]\d{3}-[A-Za-z]{2}\d$/;
  return procodepat.test(productCode.value.trim());
}

function isValidQuantity(quantity) {
  const num = Number(quantity.value);
  return !isNaN(num) && num > 0;
}

function isValidComplaintsGroup(complaintsGroup) {
  const checkboxes = complaintsGroup.querySelectorAll('input[type="checkbox"]');

  for (let checkbox of checkboxes) {
    if (checkbox.checked) {
      return true;
    }
  }

  return false; 
}

function isValidComplaintDescription(complaintDescription) {
  const otherCheckbox = document.querySelector("#other-complaint");
  
  if (otherCheckbox && otherCheckbox.checked) {
    return complaintDescription.value.trim().length >= 20;
  }

  return true;
}

function isValidSolutionsGroup(solutionsGroup) {
  const radios = solutionsGroup.querySelectorAll('input[type="radio"]');

  for (let radio of radios) {
    if (radio.checked) {
      return true; 
    }
  }

  return false; 
}

function isValidSolutionDescription(solutionDescription) {
  const otherRadio = document.querySelector('#other-solution');
  
  if (otherRadio && otherRadio.checked) {
    if (solutionDescription.value.trim().length < 20) {
      return false;
    }
  }
  return true;
}

function validateForm(){
  const ans={
    "full-name":isValidFullName(fullName),
    "email":isValidEmail(email),
    "order-no":isValidOrderNo(orderNo),
    "product-code":isValidProductCode(productCode),
    "quantity":isValidQuantity(quantity),
    "complaints-group":isValidComplaintsGroup(complaintsGroup),
    "complaint-description":isValidComplaintDescription(complaintDescription),
"solutions-group":isValidSolutionsGroup(solutionsGroup),
    "solution-description": isValidSolutionDescription(solutionDescription),
  }
  return ans;
}

form.addEventListener("change", (e) => {
    e.preventDefault();
  const result = validateForm();

  if (result["full-name"]) {
    fullName.style.borderColor = "green";
  } else {
    fullName.style.borderColor = "red";
  }

  if (result["email"]) {
    email.style.borderColor = "green";
  } else {
    email.style.borderColor = "red";
  }

  if (result["order-no"]) {
    orderNo.style.borderColor = "green";
  } else {
    orderNo.style.borderColor = "red";
  }

  if (result["product-code"]) {
    productCode.style.borderColor = "green";
  } else {
    productCode.style.borderColor = "red";
  }

  if (result["quantity"]) {
    quantity.style.borderColor = "green";
  } else {
    quantity.style.borderColor = "red";
  }

  if (result["complaints-group"]) {
    complaintsGroup.style.border = "2px solid green";
  } else {
    complaintsGroup.style.border = "2px solid red";
  }

  if (result["complaint-description"]) {
    complaintDescription.style.borderColor = "green";
  } else {
    complaintDescription.style.borderColor = "red";
  }

  if (result["solutions-group"]) {
    solutionsGroup.style.border = "2px solid green";
  } else {
    solutionsGroup.style.border = "2px solid red";
  }

  if (result["solution-description"]) {
    solutionDescription.style.borderColor = "green";
  } else {
    solutionDescription.style.borderColor = "red";
  }
});

function isValid(validateForm){
  for(let field in validateForm){
    if(validateForm[field] === false)
    return false;
  }
  return true;
}
form.addEventListener("submit",(e)=>{
    e.preventDefault();
  if(isValid() === false){
    const result=validateForm();
    for(let field of result){
      if(result[field] === false){
        field.style.borderColor="red";
        messageBox.style.display="block";
      }
    }
  }
});