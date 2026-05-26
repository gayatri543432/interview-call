const cl=console.log;

function hrCall(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success=Math.random()>.5
            if(success){
                let res='The candidate is selected for 1st round!!'
                resolve(res)
            }else{
                let err='The candidate is not shortlisted!!!'
                reject(err)
            }
        },300)
    })
}
function firstInterview(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success=Math.random() >.5
            if(success){
                let res="The candidate is selected for second round!!"
                resolve(res)
            }else{
                let err="The candidate not good in basics!!"
                reject(err)
            }
        },300)
    })
}
function  secondRound(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random() >.5
            if(success){
                let res='The candidate is selected for Final round!!!'
                resolve(res)
            }else{
                let err='Candidate is not good in programing...!!'
                reject(err)
            }
        }, 200);
    })
}
function finalRound(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random()>.5
            if(success){
                let res='Congratulations... your are selected for Software devloper position!!'
                resolve(res)
            }else{
                let err='sorry.. You are not selected..'
                reject(err)
            }
        }, 300);
    })
}
hrCall()
    .then(res=>{
        cl(res)
        return firstInterview()
    })
    .then(res=>{
        cl(res)
        return  secondRound()
    })
    .then((res)=>{
        cl(res)
        return finalRound()
    })
    .catch(err=>cl(err))