"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
var AbstractClass_1 = require("./AbstractClass");
//Login page
var LoginPage = /** @class */ (function (_super) {
    __extends(LoginPage, _super);
    function LoginPage() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    LoginPage.prototype.verifyPage = function () {
        console.log('Login Page Verified');
    };
    LoginPage.prototype.enterUsername = function () {
        console.log('Entered UserName');
    };
    LoginPage.prototype.enterPassword = function () {
        console.log('Entered Password');
    };
    LoginPage.prototype.clickLogin = function () {
        console.log('Clicked on Login');
    };
    return LoginPage;
}(AbstractClass_1.default));
//product page
var ProductPage = /** @class */ (function (_super) {
    __extends(ProductPage, _super);
    function ProductPage() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ProductPage.prototype.verifyPage = function () {
        console.log('Page Verified');
    };
    ProductPage.prototype.searchProduct = function () {
        console.log('Product searched successfully');
    };
    ProductPage.prototype.addToCart = function () {
        console.log('Product added to the cart');
    };
    return ProductPage;
}(AbstractClass_1.default));
exports.default = ProductPage;
//execution
var login = new LoginPage();
login.waitForPageLoad();
login.verifyPage();
login.enterUsername();
login.enterPassword();
login.clickLogin();
login.getPageTitle();
