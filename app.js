function findThreeLettersWord(arr){
    for (let i = 0; i < arr.length; i++){
        if (arr[i].length === 3){
            return arr[i];
        }
    }
    return null; 
}
