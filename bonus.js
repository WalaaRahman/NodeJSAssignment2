var findKthPositive = function (arr, k) {
    let missingArray = []
    let index = 0;
      for(j=1 ; j <=1000 ; j ++){
    
        if(j == arr[index]) {
            index++;
        }
        else {
            missingArray.push(j);
        }
      }
  
   return missingArray[k-1]
};
