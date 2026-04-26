function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("msg");

  if (name === "" || email === "") {
    msg.innerHTML = "Please fill all fields";
    msg.style.color = "red";
    return false;
  } else {
    msg.innerHTML = "Form submitted successfully!";
    msg.style.color = "green";
    return false;
  }
}