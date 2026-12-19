const gameTable= document.getElementById("gameTable");

let tableData=[];

for(let r=0 ;r<gameTable.rows.length ; r++){
       let rowArray=[];
       let currentRow=gameTable.rows[r];

       for(let c=0 ;c<currentRow.cells.length;c++){
           let currentCell = currentRow.cells[c].querySelector("input");
           rowArray.push(currentCell);
       }


tableData.push(rowArray);
}


gameTable.addEventListener("input",function(event){
  if(event.target.tagName==="INPUT"){
     const input =event.target;
     const cell=input.parentElement;
     const row =cell.parentElement;

     tableData[row.rowIndex][cell.cellIndex]=input.value;

   console.log("change the data array ", tableData);
  }

}  );




