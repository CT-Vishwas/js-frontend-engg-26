function func1(params) {
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
        console.log("func1 is called...");    
        }, 2000);
    })
}


function func2(params) {
    console.log("func2 is called....");
}

func1()
.then(
func2()
)
.catch(
    ()=> {
        console.log("Error");
        
    }
)


// function loadProfile(userId, onSuccess, onError) {
//     setTimeout(() => {
//        if (!userId){
//         onError(new Error('Missing User Id'));
//         return;
//        } 
//        onSuccess({id: userId, name: 'Vishwas'});
//     }, 2000);
// }

// loadProfile(
//     101,
//     (profile) => console.log('Loaded: ', profile.name),
//     (err) => console.error(err.message)
// );

