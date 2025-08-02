
// Fechar notificação
function closeNotification() {
    const notification = document.getElementById("job-notification");
    if (notification) {
        notification.style.display = "none";
    }
}

// Mostrar tipos de emprego (pode ser substituído por modal ou redirecionamento futuro)
async function showJobTypes() {
    const apiKey="to5udk90t32s40mciluj7obnq969tumq0urw8mq3pgt69t1v8c3pbo61qmds";
    const payload={
        "amount": 399,
        "context": "Obter premium Jobani",
        "callbackUrl": "https://wa.me/",
        "returnUrl": "https://jobani.co.mz",
        "currency": "MZN",
         "enviroment": "prod"
        }
    const req=await fetch("https://nhonga.net/api/payment/create",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                apiKey
            },
            body:JSON.stringify(payload)
        });
        
    const res=await req.json();
    if(req.status==200){
        window.location.href=res.redirectUrl;
    }else{
        console.log(res);
    }
    
}
