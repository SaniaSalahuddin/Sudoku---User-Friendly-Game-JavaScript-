var numSelected=null;
var tileSelected=null;
let error=0;
let time=0;
let interval;
var board={
  0: [  "--74916-5",
    "2---6-3-9",
    "-----7-1-",
    "-586----4",
    "--3----9-",
    "--62--187",
    "9-4-7---2",
    "67-83----",
    "81--45---"],
 1:[
          "----9-6-5",
    "2-----3--",
    "--6--7-1-",
    "-5-6----4",
    "--3------",
    "--62--1--",
    "9-4-7----",
    "-7-83----",
    "81--4----"
    ],
   2: [
      "--------5",
    "2--------",
    "-6-------",
    "-5------4",
    "--3----9-",
    "---2--1--",
    "--4-----2",
    "-7-------",
    "-1-------"
   ]
}
var solution=[
   "387491625",
    "241568379",
    "569327418",
    "758619234",
    "123784596",
    "496253187",
    "934176852",
    "675832941",
    "812945763"
]
window.onload=function(){
   startGame();
}
function startGame(){
    //creation of the number panel
  for(let i=1;i<=9;i++){
    let number=document.createElement('div');
    number.innerText=i;
    number.id=i;
      number.addEventListener("click",selectNum);
    number.classList.add('num')
  
    document.getElementById('digit').appendChild(number);
  }
  //Now we create a board 
let data=null;

document.getElementById('easybtn').addEventListener('click',()=>{
   
    data=board[0];
       let btn=document.getElementById('easybtn');
    btn.style.backgroundColor='rgb(160, 161, 163)';
    let btn1=document.getElementById('hardbtn');
    btn1.style.backgroundColor='whitesmoke';
    let btn2=document.getElementById('medbtn');
    btn2.style.backgroundColor='whitesmoke';

   
})
document.getElementById('medbtn').addEventListener('click',()=>{
  
    data=board[1];
     let btn=document.getElementById('medbtn');
    btn.style.backgroundColor='rgb(160, 161, 163)';
    let btn1=document.getElementById('hardbtn');
    btn1.style.backgroundColor='whitesmoke';
    let btn2=document.getElementById('easybtn');
    btn2.style.backgroundColor='whitesmoke';
   
})
document.getElementById('hardbtn').addEventListener('click',()=>{
   
   data=board[2];
     let btn=document.getElementById('hardbtn');
     btn.style.backgroundColor='rgb(160, 161, 163)';
      
    let btn1=document.getElementById('easybtn');
    btn1.style.backgroundColor='whitesmoke';
    let btn2=document.getElementById('medbtn');
    btn2.style.backgroundColor='whitesmoke';
   
})


document.getElementById('new').addEventListener('click',()=>{
   time=0;
  error=0;
    document.getElementById('error').innerText = `x${error}`;
       clearInterval(interval);
    setTime();
    if(data===null){
        data=board[0];
        createboard(board[0]);
    }
    else{
      
        createboard(data);
    }
     console.log(data);
})

   
    //show the solve one 
    document.getElementById('solve').addEventListener('click',()=>{
  
        createboard(solution);
    })

   
}

function createboard(board){
          document.getElementById('board').innerHTML="";
    for(let r=0;r<9;r++){
        for(let c=0;c<9;c++){
            let tile=document.createElement('div');
            tile.id=r.toString()+'-'+c.toString();
            if(r===2 || r===5){
                tile.classList.add('horizontal');
            }
            if(c===2 || c===5){
                tile.classList.add('vertical');
            }
            if(board[r][c]!=='-'){
                 tile.innerText=board[r][c];
                 tile.classList.add('color');
                     
            }
              tile.classList.add('tile');
      
           tile.addEventListener('click',selectTile);
         document.getElementById('board').appendChild(tile);
        }
    }
}
function check(tile){
    console.log(tile.classList)
    if(tile.style.color===' rgb(226, 39, 39)'){
        console.log('hy');
        return false

    }
    else{
        console.log('hello');
        return true;
    }
}
let data=true;
function selectTile(){
    if(numSelected){
      
        if(this.innerText!=='' && data){
            return;

        }
      
        
    }
    
   let selectedTile=this;
   let coords=selectedTile.id.split('-');
   let r=parseInt(coords[0]);
   let c=parseInt(coords[1]);
   
 if(solution[r][c]===numSelected.id){
    selectedTile.innerText=numSelected.id;
    selectedTile.classList.remove('red');
    data=true;
   }
   else{
    selectedTile.innerText=numSelected.id;
    selectedTile.classList.add('red');
    data=false;
    console.log(selectedTile);
   
   
    error++;
    document.getElementById('error').innerText=`x${error}`;
   }
 
  


}
function selectNum(){
    if(numSelected!==null)
    {
        numSelected.classList.remove('selectNumber');
    }
    numSelected=this;
    numSelected.classList.add('selectNumber');
}
function setTime(){
    interval=setInterval(()=>{
    time++;
    let minutes=Math.floor(time/60);
    let seconds=Math.floor(time%60);
    document.getElementById('time').innerText=(minutes<10?"0"+minutes : minutes)+":"+(seconds<10?"0"+seconds:seconds);




    },1000);
}
