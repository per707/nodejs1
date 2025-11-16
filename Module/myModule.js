function companyInfo(){
    comName = "Tech Solutions Inc.";
    return comName;
}
const companyInfo2=()=>{
    comName = "Tech Solutions Inc.";
    return comName;
}
function devName(Name){
    return console.log("Developer Name: " + Name);
}
const currentDate =()=>{
    let date = new Date();
    return date.getHours() +":"+ date.getMinutes() +":"+ date.getSeconds()+"         "+ date.getDate() + "/" + (date.getMonth()+1) + "/" + date.getFullYear();
}
function formatNumber (num){
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
}

module.exports.companyInfo = companyInfo;
module.exports.devName = devName;
module.exports.currentDate = currentDate;
module.exports.companyInfo2 = companyInfo2;
module.exports.formatNumber = formatNumber;