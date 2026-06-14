let string = "";
let buttons = document.querySelectorAll('.button');
let isOn = true;
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click', (e)=>{
        if(e.target.innerHTML == '='){
            string = eval(string);
            document.querySelector('input').value = string;
        }
        else if(e.target.innerHTML == 'AC'){
            string = "";
            document.querySelector('input').value =string;
        }
        else if(e.target.innerHTML =='OFF'){
            if(isOn){
            isOn = false;
            string = "";
            document.querySelector('input').placeholder = "Calculator is OFF";
        }
        else{
            isOn = true;
            document.querySelector('input').placeholder = "Calculator is On";
            return;
        }
    }
        else if(!isOn){
            alert("Please turn on the Calculator"); 
        }
        else if(e.target.innerHTML =='%'){
            string = string + '/100';
            document.querySelector('input').value = string;
        }
        else if(e.target.innerHTML == '^'){
    string += '**';
    document.querySelector('input').value = string;
}
        else{
            console.log(e.target)
            string = string + e.target.innerHTML;
            document.querySelector('input').value = string;
        }
        })
    })
