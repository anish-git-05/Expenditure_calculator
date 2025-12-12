const submit_itm=document.getElementById("submit_item")
let expenses=[]
function render(){
    const show=document.getElementsByClassName("show")
    show[0].innerHTML=""
    for(i=0;i<expenses.length;i++){
        let obj1=expenses[i]
        let e=document.createElement("p")
        e.innerText=obj1.obj_name+" has price "+obj1.obj_price+" of which "+obj1.obj_qty+" was bought on the date "+obj1.obj_date
        show[0].appendChild(e)
    }
}

function total_expenditure(){
    let sum=0
    for(i=0;i<expenses.length;i++){
        sum+=Number(expenses[i].obj_price*expenses[i].obj_qty)
    }
    document.getElementById("t_exp").innerText=sum
}

function save_data(){
    let data=JSON.stringify(expenses)
    localStorage.setItem("expenses",data)
}
submit_itm.addEventListener("click",function(){
    console.log("clicked")
    const name=document.getElementById("item")
    const price=document.getElementById("price")
    const date=document.getElementById("date")
    const qty=document.getElementById("quantity")
    let item_name=name.value
    let item_price=price.value
    let item_date=date.value
    let item_qty=qty.value
    if(item_name==''||item_price==''||item_qty==''||item_date=='')return ''
    let item_obj={id:Date.now(),obj_name:item_name,obj_price:item_price,obj_date:item_date,obj_qty:item_qty}
    console.log(item_obj)
    expenses.push(item_obj)
    save_data()
    console.log(expenses)
    render()
    name.value=''
    price.value=''
    date.value=''
    qty.value=''
    total_expenditure()
})


