const VALID_USER = "admin";
const VALID_PASS = "Test123";

function login(username: string, password: string): boolean{
    if(username=== VALID_USER && password === VALID_PASS){
        console.log(`login successful for user:$ {username}`);
        return true
    }else {

console.log(`login failed for user:$ {username}`);
return false;
    }

}

function loginTernary(username: string, password: string): boolean{
    const isSuccess = username === VALID_USER && password === VALID_PASS;
    console.log(`Result from login: ${loginDemo}`);
console.log(`Result from login: `)
return isSuccess;}
function loginEarlyResturn (username: string, password: string): boolean{
    if(username !== VALID_USER || password !== VALID_PASS)
console.log(`Login failed for user ${username}`);
    return false;
    console.log(`Login successful for user: ${username}`);
    return true;
    }
  
    function loginGuardClause (username: string, password: string): boolean{
        if(username !== VALID_USER){
            console.log("Invalid username");
            return false;
        }
        console.log(`Login Guard successful for user: ${username}`);
    return true;  
    }
    
const loginDemo = login("admin", "Test123")
const loginDemo2 = loginTernary("guest", "Wrong")
const loginDemo3 = loginEarlyResturn("admin", "wrong")
const loginDemoGuard = loginGuardClause("guest", "Test123!")
console.log(`Result from login: ${loginDemo2}`);
console.log(`Result from login: ${loginDemo}`);
console.log(`Result from login: ${loginDemo3}`);
console.log(`Result from login: ${loginDemoGuard}`)
