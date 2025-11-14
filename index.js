function signup(userName) {
    let users = ["vasu", "ram", "sri", "kavi"];  // already registered users

    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

console.log(signup("ram"));     // Already exists
console.log(signup("john"));    // New user
