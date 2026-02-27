let todo=[];

let req=prompt("Enter the task you want to perform \n 1.QUIT \n 2.LIST \n 3.ADD \n 4.DELETE");

while(true){
    req = req.toLowerCase();

    if(req=="quit"){
        console.log("quitting the app");
        break;
    }
    else if(req=="list"){
        console.log("################");
        for(let i=0;i<todo.length;i++){
            console.log(i,todo[i]);
        }
        console.log("################")
    }
    else if(req=="add"){
        let element=prompt("enter the task you want to add");
        todo.push(element);

    }
    else if(req=="delete"){
        let element=prompt("enter element's index to delete");
        todo.splice(element,1);
        console.log("element deleted successfully");
    }
    else{
        console.log("wrong input");
    }
    req=prompt("Enter the task you want to perform \n 1.QUIT \n 2.LIST \n 3.ADD \n 4.DELETE");

}

