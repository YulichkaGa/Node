const usersService = require('./BLL/usersService');

const ID=4;

usersService.getUserData(ID).then(console.log).catch(console.error);