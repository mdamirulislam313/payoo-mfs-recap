document.getElementById('btn-add-money')
.addEventListener ('click', function(event){
    event.preventDefault();
    
    const addMoney=document.getElementById('input-add-money').value;
    const PinNumber =document.getElementById('input-pin-number').value;
    const balance =document.getElementById('account-balance').innerText;

    if(PinNumber === '321'){
        const addMoneyNumber = parseFloat (addMoney);
        const addBalance = parseFloat ( balance);
        const newBalance = addMoneyNumber + addBalance;
        document.getElementById('account-balance').innerText = newBalance;
    }
    else{
        alert('Failed to add mony.')
    }
})