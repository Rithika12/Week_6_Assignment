class LoginTest{
    public browserName:string='Chrome'
    private password:string='admin123'
    protected userName:string='tester'

public openApplication(){
    console.log("Opening browser using "+this.browserName)
}
public login(){
    console.log("UserName:"+this.userName)
    console.log("Password:"+this.password);
    
}
}
let obj1=new LoginTest()
obj1.openApplication()
obj1.login()
console.log(obj1.browserName);
