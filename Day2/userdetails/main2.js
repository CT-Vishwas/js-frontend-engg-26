function fetchUser(id) {
    return new Promise(
    (resolve, reject) =>{
        setTimeout(() => {
            if (!id){
                reject(new Error('User ID is required'))
            }
            resolve({id, name: 'vishwas' })
        }, 3000)
    })
}

async function loadUser(id) {
    const user = await fetchUser(id);
    console.log(user);
}

loadUser(12);