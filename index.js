const fs = require('fs') 

    fs.readFile('arquivo.txt','uft8',(err, data) => {
        if (err) {
            console.log(err)
            return
        }
        console.log(data)
            
        
    })



