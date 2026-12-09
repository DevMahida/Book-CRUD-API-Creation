const app = require('./src/app');
const port = 3000;

app.listen(port,(err)=>{
    if (!err) {
        console.log(`Server is ruuning on ${port}`);
    } else {
        console.log(`Error:- ${err}`);
    }
});