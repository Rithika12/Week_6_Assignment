import { PageRules } from "./Interface";
import BasePage from "./AbstractClass";
//Login page
class LoginPage extends BasePage implements PageRules{
    verifyPage():void{
        console.log('Login Page Verified');
    }
    enterUsername():void{
        console.log('Entered UserName');
    }
    enterPassword():void{
        console.log('Entered Password');
    }
    clickLogin():void{
        console.log('Clicked on Login');
    }

}
//product page
class ProductPage extends BasePage implements PageRules {
    verifyPage(): void {
        console.log('Page Verified');
    }
    searchProduct():void{
        console.log('Product searched successfully');
    }
    addToCart():void{
        console.log('Product added to the cart');

    }
}
export default ProductPage;
//execution
const login=new LoginPage()
login.waitForPageLoad();
login.verifyPage();
login.enterUsername();
login.enterPassword();
login.clickLogin();
login.getPageTitle();