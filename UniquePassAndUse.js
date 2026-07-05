function generateEmail(){
    return `testingAuto${Date.now()}@test.com`;

}

function generatePass(){
    return `test@${Math.floor(Math.random()*100000)}`;
}

module.exports={generateEmail,generatePass}