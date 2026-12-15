var LoginTest = /** @class */ (function () {
    function LoginTest() {
        this.browserName = 'Chrome';
        this.password = 'admin123';
        this.userName = 'tester';
    }
    LoginTest.prototype.openApplication = function () {
        console.log("Opening browser using " + this.browserName);
    };
    LoginTest.prototype.login = function () {
        console.log("UserName:" + this.userName);
        console.log("Password:" + this.password);
    };
    return LoginTest;
}());
var obj1 = new LoginTest();
obj1.openApplication();
obj1.login();
console.log(obj1.browserName);
