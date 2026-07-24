const fs = require("fs");
const fileName="sample.txt";
const data=`Employee Name:subashini, 
Employee ID: 12345`;

fs.writeFile(fileName,data,function(err)
{
    if(err)
    {
        console.log(err);
    }
    else
    {
        console.log("File created successfully");
    }

fs.readFile(fileName,function(err,data)
{
    if(err)
    {
        console.log(err);
    }
    else
    {
     console.log(data);
  }
});
});

 console.log(data);