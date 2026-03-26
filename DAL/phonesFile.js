const jf=require('jsonfile')

const FILE='./data/users.json';

const getPhones=(id)=>{
    return jf.readFile(FILE);
}
module.exports={getPhones};
