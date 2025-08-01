document.getElementById ('btn-cash-money')
.addEventListener ('click', function(event){
    event.preventDefault();

    const cashOut = document.getElementById('input-cash-number').value;
    const PinNumber = document.getElementById('input-cash-out').value;
    const balance = document.getElementById('account-balance').innerText;
    if(PinNumber === '321'){
        console.log('im happy')
        const addCashOutNumber = parseFloat(cashOut);
        const addBalanceNumber = parseFloat (balance);
        const newBalance = addBalanceNumber - addCashOutNumber;
        console.log(addCashOutNumber,addBalanceNumber,newBalance)
        document.getElementById('account-balance').innerText = newBalance;
    }
    else{
        alert('wrong your pin number');
    }
})