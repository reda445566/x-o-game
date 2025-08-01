let turn = 'x';
let title = document.querySelector('.title')

let sqares = [];
function end(num1, num2, num3) {

    title.innerHTML = `${sqares[num1]} winner`; // استخدم backticks 
    // وليس علامات اقتباس مفردة
    document.getElementById('item'+num1).style.background = '#000';
    document.getElementById('item'+num2).style.background = '#000';
    document.getElementById('item'+num3).style.background = '#000';
}

function winner (){
    for(let i = 1 ;  i < 10 ; i++){
        sqares[i] = document.getElementById('item' +i).innerHTML;
    }

    // الصفوف
    if(sqares[1] == sqares[2] && sqares[2] == sqares[3] && sqares[1] != '') {
        end(1,2,3);
    }
    else if(sqares[4] == sqares[5] && sqares[5] == sqares[6] && sqares[4] != '') {
        end(4,5,6);
    }
    else if(sqares[7] == sqares[8] && sqares[8] == sqares[9] && sqares[7] != '') {
        end(7,8,9);
    }
    // الأعمدة
    else if(sqares[1] == sqares[4] && sqares[4] == sqares[7] && sqares[1] != '') {
        end(1,4,7);
    }
    else if(sqares[2] == sqares[5] && sqares[5] == sqares[8] && sqares[2] != '') {
        end(2,5,8);
    }
    else if(sqares[3] == sqares[6] && sqares[6] == sqares[9] && sqares[3] != '') {
        end(3,6,9);
    }
    // الأقطار
    else if(sqares[1] == sqares[5] && sqares[5] == sqares[9] && sqares[1] != ''){

        end(1,5,9)

    }
}
    
function game(id) {
    let element = document.getElementById(id);
    if (turn === 'x' && element.innerHTML == '') {
        element.innerHTML = 'x';
        turn = 'o'; // لتغيير الدور بعد الضغط

    title.innerHTML = 'o'
    }
    else if(turn === 'o' && element.innerHTML==''){
        turn = 'x'

        element.innerHTML='o'
       title.innerHTML = 'x' 


    }

   

    winner();
         
    
}
