const usersWS=require('../DAL/usersWS');
const phonesFile=require('../DAL/phonesFile');

const getUserData=async(id)=> {
    const {data:user} =await usersWS.getUserById(id);
    const usersPhones=await phonesFile.getPhones(id);
    const {phone}=usersPhones.find(phoneObj=>phoneObj.id===id)


        return {
            id:id,
            name:user.name,
            phone

        }

}
module.exports={getUserData};