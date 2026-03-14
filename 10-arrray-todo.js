
              let list =[];
            
              function html(){
               
                let listItems='';
                
                for (let i = 0; i<list.length; i++){
                   const htmllist = list[i];
                   const listName = htmllist.name;
                   const listDate = htmllist.date;
                   let htmlp=`
                   <div>${listName}</div>
                    <div> ${listDate}</div>
                      <button class="btn2" onclick="list.splice(${i}, 1)
                    html();"> Delete</button>`;
                   listItems += htmlp;
                  
                }
                 
                document.querySelector('.listP').innerHTML = listItems;
              }






              function addTodo(){
               const nameList = document.querySelector('.list');
               const date = document.querySelector('.datepick');
               const datepicker = date.value
               let listName=nameList.value;
               list.push({
                name : listName,
                date : datepicker
               });
               console.log(list);
               nameList.value='';
                html();
              }

             