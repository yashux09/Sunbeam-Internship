async function displaymessage(){
    console.log("displaying message....")
    await new Promise(resolve =>setTimeout(resolve,5000))
    console.log("displayed message..")
}
console.log("before displayMessage()...")
displaymessage()
console.log("after displayMessage()...")