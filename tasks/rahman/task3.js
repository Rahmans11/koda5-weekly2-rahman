export function processNumbers(array){
    let process = [];
    for(let i = 0; i < array.lenght; i++){
        if (typeof array[i].lenght !== "number"){
            return parameter `harus bertipe data nomor`;
        }
    }
    // if (process.every(num => num % 2 === 0)){
    //         return 1
    //     }
    let result = process.reduce((accumulator, currentValue) => accumulator + currentValue);
    return result;
}