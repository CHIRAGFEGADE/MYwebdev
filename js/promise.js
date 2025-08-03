function fetchData(){
    return new Promise((reslove, reject) =>{

        setTimeout(() => {
            let success = true;
            if(success){
                reslove("data fetched successfully")
            }else{
                reject("error fetched data");
            }
        }, 3000);
    });
}

fetchData()
    .then((data)=> {
        console.log(data);
        return data.toUpperCase();
        
    })
    .then((value) =>{
        console.log(value);
        
    })
    .catch((error)=> console.error(error))