function naming(x){
    nr_teams = x;
    const area = document.getElementById("top");
    cont = "";
    for(var i=1;i<=x;i++){
        cont += "<div id='Team_n"+i+"' class='t_name line'> <div style='font-weight: bold'>Nazwa "+i+"</div> <br> <div><input type='text' maxlength='12' id='name_input"+i+"'></input></div> </div>";
    }
    area.innerHTML = "<br><br><br><br><div id='team_name'> "+cont+" </div> <br><br> <div id='start' onclick='start()'>START</div>";
}

function start(){
    var inp;
    for(var i=1;i<=nr_teams;i++){
        inp = document.getElementById("name_input"+i);
        if(inp.value == ""){
            return;
        }else{
            players[i-1].name = inp.value;
        }
    }
    draw_bot(nr_teams);
    draw_cat();
}