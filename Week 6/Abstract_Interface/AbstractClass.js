"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var BasePage = /** @class */ (function () {
    function BasePage() {
    }
    BasePage.prototype.waitForPageLoad = function () {
        console.log('Waiting for page to load');
    };
    BasePage.prototype.getPageTitle = function () {
        console.log('Getting page title');
    };
    return BasePage;
}());
exports.default = BasePage;
