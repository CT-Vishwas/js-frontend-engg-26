// Example of promise-based programming
function getUser(userId) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (userId > 0) {
				resolve({ id: userId, name: "Alex" });
			} else {
				reject(new Error("User ID must be positive"));
			}
		}, 500);
	});
}

getUser(1)
	.then((user) => {
		console.log("User:", user);
	})
	.catch((error) => {
		console.error("Could not get user:", error.message);
	})
	.finally(() => {
		console.log("Request finished");
	});
