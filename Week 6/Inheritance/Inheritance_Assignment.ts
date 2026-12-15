class WebComponent{
    selector: string;
    constructor(selector: string) {
        this.selector = selector;
    }
    click(){
        console.log('simulating a click');
    }
    focus(){
        console.log('simulating focusing on the component');
    }

}
class Button extends WebComponent{
    click(){
        console.log('clicking on button');
    }
}
class TextInput extends WebComponent{
    value: string = "";
    enterText(text: string): void {
        this.value = text;
        console.log(`Entered text: ${this.value}`);
    }
}
function testComponents(){
    const button = new Button("#loginButton");

    const input = new TextInput("#username");

    button.click();

    input.enterText("John");

}
testComponents();