import { PageRules } from "./Interface";
abstract class BasePage{
    waitForPageLoad():void{
        console.log('Waiting for page to load'); 
    }
    getPageTitle():void{
        console.log('Getting page title');
    }
}
export default BasePage;