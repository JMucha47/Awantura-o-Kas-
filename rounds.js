var nr_teams;
var stage = true;
var active = 0;
var winning = 200;
var pula = 0;
var players = [
    {
        "name": "",
        "wallet": 5000,
        "bet": 200
    },
    {
        "name": "",
        "wallet": 5000,
        "bet": 200
    },
    {
        "name": "",
        "wallet": 5000,
        "bet": 200
    },
    {
        "name": "",
        "wallet": 5000,
        "bet": 200
    },
    {
        "name": "",
        "wallet": 5000,
        "bet": 200
    }
]

function team_col(x){
    switch(x){
        case 2:
            return "2d1eba";
        case 1:
            return 109345;
        case 5:
            return "c97705";
        case 4:
            return "b30909";
        case 3:
            return "7f0b8e";
    }
}

function team_colb(x){
    switch(x){
        case 5:
            return "964405";
        case 1:
            return 106023;
        case 2:
            return "2a1b76";
        case 3:
            return "4c0b5c";
        case 4:
            return "801717";
    }
}

function respec(){
    if(nr_teams != null && stage == true){
        for(var i=0;i<nr_teams;i++){
            players[i].wallet = 5000;
            players[i].bet = 200;
        }
        pula = 0;
        winning = 200;
        active = 0;
        draw_bot(nr_teams);
    }
}

function draw_cat(){
    const where = document.getElementById("top");
    where.innerHTML = "";
    var cont = "";
    var type = 1;
    var col;
    var which = 0;
    question.forEach(element => {
        if(element.picked == 5) col = "exhaust";
        else col = "cat"+type;
        cont += "<div class='category "+col+" line' onclick='asking("+which+")'> <span class='l'>"+element.picked+"</span> <span class='r'>"+element.category+"   </span> <div class='stopper'></div></div>"
        type = type*-1;
        which++;
    });
    where.innerHTML = "<div id='categories'> "+cont+"<div class='stopper'></div> </div>";
}

function initialbet(){
    for(var i=0;i<nr_teams;i++){
        if(players[i].wallet >= 200) players[i].bet = 200;
    }
}

function montransfer(x){
    for(var i=0;i<x;i++){
        pula += players[i].bet;
        players[i].wallet -= players[i].bet;
        if(players[i].bet == 200) players[i].wallet -= 300;
        players[i].bet = 0;
    }
    draw_bot(nr_teams);
}

function conclusion(x){
    if(x) {
        players[active-1].wallet += pula;
        pula = 0;
    }
    initialbet();
    active = 0;
    draw_bot(nr_teams);
    winning = 200;
    draw_cat();
    stage = true;
}

function asking(x){
    if(question[x].picked<5 && winning>200){
        montransfer(nr_teams);
        const where = document.getElementById("top");
        where.innerHTML = "<div id='q_text'> "+question[x].quess[question[x].picked].text+" </div> <div id='ques_op'><input type='number' id='hintsys'></input> <div class='butt' onclick='hint("+x+")'>Podpowiedź</div> <div class='butt' onclick='check("+x+")'>Sprawdź</div></div>";
        stage = false;
    }
}

function hint(x){
    var offer = document.getElementById("hintsys").value;
    if(offer>0 && offer%100==0){
        players[active-1].wallet -= offer;
        draw_bot(nr_teams);
        document.getElementById("ques_op").innerHTML = "<div class='hint_op'>a. "+question[x].quess[question[x].picked].a+"</div> <div class='hint_op'>b. "+question[x].quess[question[x].picked].b+"</div> <div class='hint_op'>c. "+question[x].quess[question[x].picked].c+"</div> <div class='hint_op'>d. "+question[x].quess[question[x].picked].d+"</div> <br> <div class='butt stopper' onclick='check("+x+")'>Sprawdź</div>";
    }
}

function check(x){
    const where = document.getElementById("top");
    where.innerHTML = "<div id='q_text'> "+question[x].quess[question[x].picked].answer+" </div><div class='butt' onclick='conclusion(true)'>Poprawnie</div> <div class='butt' onclick='conclusion(false)'>Niepoprawnie</div>";
    question[x].picked++;
}

function upbet(x){
    if(players[x-1].wallet>winning){
        winning += 100;
        players[x-1].bet = winning;
        active = x;
        draw_bot(nr_teams);
    }
}

function vabank(x){
    if(players[x-1].wallet>winning){
        winning = players[x-1].wallet;
        players[x-1].bet = winning;
        active = x;
        draw_bot(nr_teams);
    }
}

function draw_team(x){
    const where = document.getElementById("Team"+x);
    var monie = players[x-1].wallet - players[x-1].bet;
    where.innerHTML = "<div class='bet'>"+players[x-1].bet+"</div> <div class='name' style='background-color: #"+team_col(x)+";border-color: #"+team_colb(x)+"'>"+players[x-1].name+"</div> <div class='balance'>"+monie+"</div> <div class='upbet' onclick='upbet("+x+")'>+100</div> <div class='vabank' onclick='vabank("+x+")'>VaBanque</div>";
}

function draw_bot(x){
    const area = document.getElementById("bottom");
    area.innerHTML = "";
    for(var i=1;i<=x;i++){
        area.innerHTML += "<div id='Team"+i+"' class='team line'></div>";
        draw_team(i);
    }
    area.innerHTML += "<div class='team line'><div class='bet'> "+pula+" </div></div>";
    if(active>0) document.getElementById("Team"+active).style.backgroundColor = "lightblue";
}