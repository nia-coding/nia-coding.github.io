const fs=require('fs'),path=require('path');if(!fs.existsSync('publishing/preserved'))process.exit(0);fs.cpSync('publishing/preserved','public',{recursive:true});
