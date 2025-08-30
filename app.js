var students = [];

function signup() {
  //repeatedAction();
  var firstName = document.getElementById("fName").value;
  var lastName = document.getElementById("lName").value;
  var age = document.getElementById("age").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  var stdData = {
    firstName: firstName, // if the key and value are same so no need to reuse with property declartion 
    lastName: lastName, //if we use spaces in the name so implement "" or ''
    age,
    email,
    password,
  };



  students.push(stdData);

  var dataGet = JSON.parse(window.localStorage.getItem("data"));
  // console.log(dataGet[0].firstName);
  for (var i = 0; i < dataGet.length; i++) {
    if (dataGet[i].email === email) {
      alert("Email already exists");
      window.location.href = "login.html";
      return;
    }

    alert("Signup successful");
  }

  window.localStorage.setItem("data", JSON.stringify(students));
  window.location.href = "login.html";









}

const login = () => {
  var loginEmail = document.getElementById('loginEmail').value;
  var loginPassword = document.getElementById('loginPassword').value;
  var getData = window.localStorage.getItem('data');

  getData = JSON.parse(getData);
  // console.log(getData[0].firstName);
  for (var i = 0; i <= getData.length; i++) {
    // console.log(getData[i]);
    if (getData[i].email === loginEmail && getData[i].password === loginPassword) {
      // console.log(getData[i]);
      alert("Wellcome to the professional world ");
      window.location.href = "Home.html";
      return;

    } else {
      alert("Your email or password is incorrect");
    }
  };
};

function loadUser() {
  console.log("Hello World");
  
}







