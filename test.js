const greet=requried('./app');

if(greet()==="Hello from devops"){
    console.log("Test passed");
    process.exit(0);
}
else{
        console.log("Text failed");
        Process.exit(1);
    }
