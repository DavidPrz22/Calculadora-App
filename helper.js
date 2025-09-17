document.addEventListener('DOMContentLoaded', ()=> {

    const operation_string = document.querySelector('.string');

    const calculator = document.querySelector('.calculator-body');

    const submit = document.querySelector('.submit');
    const deletion = document.querySelector('.deletion');

    const last_operation = document.querySelector('.last-operation');

    const show_history = document.querySelector('#history-button');
    const close_history = document.querySelector('#history-button-close');

    const history_container = document.querySelector('.history');
    const history_list = document.querySelector('.history-list');

    let archive = [];

    calculator.addEventListener('click', (e)=>{

        if (e.target.matches('.print')) {
            if (deletion.matches('.CA') && e.target.matches('.print:not(.operation)')) {

                let button_text = e.target.innerText;
                operation_string.innerText = button_text;
                deletion.classList.remove('CA');
                deletion.innerText = 'CE';
                last_operation.innerText = `ANS = ${archive[archive.length-1].answer}`;

            } else if (deletion.matches('.CA') && e.target.matches('.print.operation')){

                let button_text = e.target.innerText;
                operation_string.innerText += button_text;
                deletion.classList.remove('CA');
                deletion.innerText = 'CE';
                last_operation.innerText = `ANS = ${archive[archive.length-1].answer}`;

            }else if (operation_string.innerText == '0'){
                
                let button_text = e.target.innerText;

                if (button_text == '.' || e.target.matches('.operation')) {

                    operation_string.innerText += button_text;
                } else {

                    operation_string.innerText = button_text;
                }
                
            } else if (e.target.matches('.operation')){
                let last_character = operation_string.innerText.length - 1;
                let button_text = e.target.innerText;

                if (operation_string.innerText[last_character] == '-') {
                    if (button_text == '(') {
                        operation_string.innerText += button_text;
                    } else {
                        operation_string.innerText = operation_string.innerText;
                    }

                //adding hyphen to add negative number
                } else if ((operation_string.innerText[last_character] == 'x' || operation_string.innerText[last_character] == '÷' || operation_string.innerText[last_character] == '+' || operation_string.innerText[last_character] == '−') && button_text == '−') {

                    operation_string.innerText += '-';
                //replace operation when user presses a different one
                } else if (operation_string.innerText[last_character] == 'x' || operation_string.innerText[last_character] == '÷' || operation_string.innerText[last_character] == '+' || operation_string.innerText[last_character] == '−') {
                    
                    let modified = operation_string.innerText;
                    modified = operation_string.innerText.slice(0, -1) + button_text;
                    operation_string.innerText = modified;

                //Print operations into string
                } else {
                    operation_string.innerText += button_text;
                }

            //Print numbers into string
            } else {

                let button_text = e.target.innerText;
                operation_string.innerText += button_text;
            }
        }

        if (e.target.matches('.deletion')) {

            if (operation_string.innerText.length > 1){
                operation_string.innerText = operation_string.innerText.slice(0, -1);
            } else {
                operation_string.innerText = '0';
            }
        }

        if (e.target.matches('.CA')) {

            operation_string.innerText = 0;
            deletion.innerText = 'CE';
            last_operation.innerText = '';
            deletion.classList.remove('CA');
        }
    });

    submit.addEventListener('click', ()=>{
        let element = document.querySelector('.string');
        let string_test = element.innerText.toString();
        let answer_archive = string_test;
        let string = string_test.split("");

        let operation_solution = calculate(string);
        operation_solution = operation_solution.join('');

        if (last_operation.matches('.slide-in')){
            last_operation.classList.remove('slide-in');
        }

        setTimeout(()=> {
            last_operation.classList.add('slide-in');
            last_operation.innerText = `${answer_archive} =`;
        }, 10);
        


        if (archive.length > 0 && archive[archive.length - 1].operation != answer_archive) {

            archive.push({operation: answer_archive, answer: operation_solution});
            const record = createRow();

            const operation_history_string = record.querySelector('.operation-history');
            const answer_history_string = record.querySelector('.answer-history');

            //change innertext of butotn
            operation_history_string.innerText = answer_archive;
            answer_history_string.innerText = operation_solution;

            //add event listener 
            operation_history_string.addEventListener('click', printToString);
            answer_history_string.addEventListener('click', printToString);

            history_list.insertBefore(record, history_list.firstElementChild);
        } else if ( archive.length == 0) {

            archive.push({operation: answer_archive, answer: operation_solution});
            const record = createRow();

            const operation_history_string = record.querySelector('.operation-history');
            const answer_history_string = record.querySelector('.answer-history');

            //change innertext of butotn
            operation_history_string.innerText = answer_archive;
            answer_history_string.innerText = operation_solution;

            //add event listener 
            operation_history_string.addEventListener('click', printToString);
            answer_history_string.addEventListener('click', printToString);

            history_list.insertBefore(record, history_list.firstElementChild);
        }
        
        element.innerText = operation_solution;

        deletion.classList.add('CA');
        deletion.innerText = 'CA';
    });

    show_history.addEventListener('click', ()=>{
        if (history_container.matches('.shown')) history_container.classList.remove('shown')
        else 
            history_container.classList.add('shown')
    });

    close_history.addEventListener('click', ()=>{
        if (history_container.matches('.shown')) history_container.classList.remove('shown')
    });

    function createRow() {
        const li = document.createElement('li');
        const button_one = document.createElement('button');
        const button_two = document.createElement('button');
        const span = document.createElement('span');

        li.classList.add('row');
        button_one.classList.add('operation-history');
        button_two.classList.add('answer-history');
        span.innerText = '=';

        li.appendChild(button_one);
        li.appendChild(span);
        li.appendChild(button_two);
        return li;
    }

    function printToString(e) {
        let innerString = e.target.innerText;
        operation_string.innerText = innerString;
        last_operation.innerText = `ANS = ${archive[archive.length-1].answer}`;

        if (deletion.matches('.CA')) {

            deletion.classList.remove('CA');
            deletion.innerText = 'CE';
        }
    }

    function solve(string, index, type) {

        let left, right;
        let leftMost, rightMost;
        let indexOP = index;
        //left side
        for (let i = indexOP - 1; i >= 0; i--) {
            if (!string[i].match(/[0-9]/) && string[i] != '.' && string[i] != '-'){
    
                let indexLeftFound = i + 1;
                leftMost = indexLeftFound;
                left = string.slice(indexLeftFound, indexOP);
                break;
    
            } else if ((!string[i].match(/[^0-9]/) && i == 0)||( string[i] == '-' && i == 0)) {
    
                let indexLeftFound = i;
                leftMost = indexLeftFound;
                left = string.slice(indexLeftFound, indexOP);
            }
        }
    
        //right side
        for (let i = indexOP + 1; i < string.length; i++) {
            if (!string[i].match(/[0-9]/) && string[i] != '.' && string[i] != '-'){
    
                let indexRightFound = i;
                rightMost = indexRightFound;
                right = string.slice(indexOP + 1, indexRightFound);
                break;
    
            } else if (!string[i].match(/[^0-9]/) && i == string.length - 1) {
    
                let indexRightFound = i + 1;
                rightMost = indexRightFound;
                right = string.slice(indexOP + 1, indexRightFound);
            }
        }
    
        left = parseFloat(left.join(''));
        right = parseFloat(right.join(''));

        ////////////////////////     EXPONENT     /////////////////
        if (type == 'exponent') {
    
            let result = (Math.pow(left, right)).toFixed(3);
            result = result.toString().split("");
    
            string.splice(leftMost, rightMost - leftMost, ...result);
            return string;
        }
    
        ////////////////////////     MULTIPLICATION     /////////////////
        if (type == 'multiplication') {
    
            let result = (left * right).toFixed(3);
            result = result.toString().split("");
    
            string.splice(leftMost, rightMost - leftMost, ...result);
            return string;
        }
    
        ////////////////////////     DIVISION     ////////////////////////
        if (type == 'division') {
    
            let result = (left / right).toFixed(3);
            result = result.toString().split("");
    
            string.splice(leftMost, rightMost - leftMost, ...result);
            return string;
        }
    
        ////////////////////////     ADITION     /////////////////////////
        if (type == 'addition') {
           
            let result = (left + right).toFixed(3);
            result = result.toString().split("");
    
            string.splice(leftMost, rightMost - leftMost, ...result);
            return string;
        }
    
        ////////////////////////     SUSTRACTION     ///////////////////////
        if (type == 'sustraction') {
           
            let result = (left + right).toFixed(3);
            result = result.toString().split("");
    
            string.splice(leftMost, rightMost - leftMost, ...result);
            return string;
        }
    }

    function solveParenthesis(string, index) {
        let indexParenthesis = index;
        let indexParenthesisClose;

        let indexSubstring_start = index + 1;
        let indexSubstring_end;

        for (let i = indexParenthesis + 1; i < string.length; i++) {

            if (string[i] == '(' ) {
                let newIndexOp = i;
                string = solveParenthesis(string, newIndexOp);
            }

            if (string[i] == ')') {
                indexSubstring_end = i;
                indexParenthesisClose = i + 1;
            }
        }

        let substring = string.slice(indexSubstring_start, indexSubstring_end);
        
        substring = operate(substring, 'exponent');
        substring = operate(substring, 'division');
        substring = operate(substring, 'multiplication');
        substring = operate(substring, 'addition');
        substring = operate(substring, 'sustraction');

        string.splice(indexParenthesis, indexParenthesisClose - indexParenthesis, ...substring);
        return string;
    }

    function checkfor(string, type) {
        
        if (type == 'division') {
            let i;
            for (i = 0; i < string.length; i++) {
                if (string[i] == '÷') {
                    return {validate: true, index: i};
                }
            }
            return {validate: false, index: i};
        }

        if (type == 'multiplication') {
            let i;
            for (i = 0; i < string.length; i++) {
                if (string[i] == 'x') {
                    return {validate: true, index: i};
                }
            }
            return {validate: false, index: i};
        }

        if (type == 'addition') {
            let i;
            for (i = 0; i < string.length; i++) {
                if (string[i] == '+') {
                    return {validate: true, index: i};
                }
            }
            return {validate: false, index: i};
        }

        if (type == 'sustraction') {
            let i;
            for (i = 0; i < string.length; i++) {
                if (string[i] == '−') {
                    return {validate: true, index: i};
                }
            }
            return {validate: false, index: i};
        }

        if (type == 'parenthesis') {
            let i;
            for (i = 0; i < string.length; i++) {
                if (string[i] == '(') { 
                    return {validate: true, index: i}
                };
            }

            return {validate: false, index: i};
        }

        if (type == 'exponent') {
            let i;
            for (i = 0; i < string.length; i++) {
                if (string[i] == '^') { 
                    return {validate: true, index: i}
                };
            }

            return {validate: false, index: i};
        }
    }

    function operateParenthesis (string, type) {

        let temp = checkfor(string, type);

        if (temp.validate == false) {
            return string;
        } else {
            let index = temp.index;
            string = solveParenthesis(string, index);
            return operateParenthesis(string, type);
        }
    }

    function operate(string, type) {
        let answer = checkfor(string, type);

        if (answer.validate == false) {
            return string;
        } else {
            let indexOP = answer.index;
            string = solve(string, indexOP, type);
            return operate(string, type);
        }
    }

    function insertHiphen(string){
        let hiphened = string
        for( let i = 0; i < hiphened.length; i++){
            if (hiphened[i]=='−') {
                if (hiphened[i + 1] == '-') {
                    hiphened.splice(i + 1, 1);
                } else { 
                    hiphened.splice(i + 1, 0,'-')
                }
            }
        }

        return hiphened;
    }

    function calculate(string) {
        let solution;

        solution = insertHiphen(string);

        solution = operateParenthesis(string, 'parenthesis');

        solution = operate(string, 'exponent');

        solution = operate(string, 'division');
       
        solution = operate(string, 'multiplication');
        
        solution = operate(string, 'addition');
        
        solution = operate(string, 'sustraction');

        return (solution)
    }
});






