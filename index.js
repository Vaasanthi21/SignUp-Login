function signup(userName) {
    let users = ["vasu", "ram", "sri", "kavi"];  

    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

console.log(signup("ram"));    
console.log(signup("john"));   


function login(userName, password) {
    let users = ["vasu", "ram", "sri", "kavi"]; 

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    }

    if (password === "Emp@123") {
        return "Login Successful...";
    } else {
        return "Wrong Password....";
    }
}

console.log(login("ram", "Emp@123"));  
console.log(login("john", "Emp@123")); 
console.log(login("ram", "wrong"));   

