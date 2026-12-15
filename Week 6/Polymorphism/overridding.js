var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Basepage = /** @class */ (function () {
    function Basepage() {
    }
    Basepage.prototype.findElement = function () {
        console.log('Finding the element');
    };
    Basepage.prototype.clickElement = function () {
        console.log('clicking the element');
    };
    Basepage.prototype.enterText = function () {
        console.log('Enter the text');
    };
    Basepage.prototype.performCommonTasks = function () {
        console.log('Performing task');
    };
    return Basepage;
}());
var LoginPage = /** @class */ (function (_super) {
    __extends(LoginPage, _super);
    function LoginPage() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    LoginPage.prototype.performCommonTasks = function () {
        console.log("Performing Login Page common tasks");
    };
    return LoginPage;
}(Basepage));
var base = new Basepage();
base.findElement();
base.clickElement();
base.enterText();
base.performCommonTasks();
var login = new LoginPage();
login.findElement();
login.clickElement();
login.enterText();
login.performCommonTasks();
