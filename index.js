//the history array
const history = [];


//this funtion create creates an object from each oporation and add it the the History array
function add_history(operands1, operands2, operation, result){
    const log = {}; //temp object
    log.operands1 = operands1;
    log.operands2 = operands2;
    log.operation = operation;

    log.result = result;

    history.push(log);
}

//display the history
function dis_history(){
    console.log('HISTORY\n');

    if(history.length === 0){
        console.log('No Stored Calculations');
    } else{
        for( let i = 0; i < history.length; i++)
        console.log(history[i].operands1, history[i].operation, history[i].operands2, '=', history[i].result);
    }
}

//check if both inputs are numbers
function check(a,b){
    return (typeof a === 'number') && (typeof b === 'number');
}

//addition function
function add(a,b){
    if(check(a,b) === true){
        add_history(a,b,'+',a+b);
    } else {console.log('Invalid Input')}
    return a+b;
}

//subtraction funtion
function sub(a, b){
    if(check(a,b) === true){
        add_history(a,b,'-',a-b);
    }
    return a-b;
}
//multiplication function
function mult(a,b){
    if(check(a,b) === true){
        add_history(a,b,'*',a*b);
    }
    return a*b;
}

//divition function
function div(a,b){
    if(check(a,b) === true){    
        add_history(a,b,'/',a/b);
    }
    return a/b;
}

//mod function (get the remainder)
function mod(a,b){
    if(check(a,b) === true){
        add_history(a,b,'%',a%b);
    }
    return a%b;
}