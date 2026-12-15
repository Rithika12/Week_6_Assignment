class Basepage{
    findElement(){
        console.log('Finding the element');
    }
    clickElement(){
        console.log('clicking the element');
    }
    enterText(){
        console.log('Enter the text');
    }
    performCommonTasks(){
        console.log('Performing task');
    }
}
class LoginPage extends Basepage {
    override performCommonTasks(): void {
        console.log("Performing Login Page common tasks");
    }
}

const base = new Basepage();
base.findElement();
base.clickElement();
base.enterText();
base.performCommonTasks();
const login = new LoginPage();
login.findElement();
login.clickElement();
login.enterText();
login.performCommonTasks();