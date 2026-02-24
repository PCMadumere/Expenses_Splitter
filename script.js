let friends = [];

 function addFriend() {
    let friendName = document.getElementById("friend").value.trim()

    if(friendName && !friends.includes(friendName)) {
        friends.push(friendName);
        let listItem = document.createElement("li");
        listItem.textContent = friendName;
        document.getElementById("friendList").appendChild(listItem);
        document.getElementById("friend").value = "";
    }
 }

 function calculateSplit() {
    let totalExpense = parseFloat(document.getElementById("expense").value);

    if(totalExpense && friends.length > 0){
        let perPerson = (totalExpense / friends.length).toFixed(2)
        document.getElementById("result").innerText = `Each person owes: ₹${perPerson}`
    } else {
        alert("Please enter valid expense and add friends.");
    }
 }





