// Product of Array Except Self;

// let arr = [1,2,3,4];
// let y = [];

// for(let i=0;i<arr.length;i++){
//     let j = arr[i];
//     let q = 1;
//     for(let k = 0;k<arr.length;k++){
//         if(arr[k] !=j){
//             q = q*arr[k];
//         }
//     }
//     y.push(q);
// }

// console.log(y)



// let arr = [2,1,5,1,3,2];
// let k = 3;
// let max = 0;

// for(let i = 0;i<arr.length-2;i++){
//     let sum = 0;
//     for(let j = i;j<i+k;j++){   
//             sum = sum + arr[j]; 
//     }
//     if(sum>=max){
//         max = sum;
//     }
// }
// console.log(max);



//selction sort
// let arr = [2,5,1,7,3,9];

// for(let i = 0;i<arr.length;i++){
//     let min = arr[i];
//     let minIndex = i;
//     for(let j = i;j<arr.length;j++){
//           if(arr[j] <min){
//             min = arr[j];
//             minIndex = j;
//           }
        
//     }
//     let temp = arr[i];
//     arr[i] = min;
//     arr[minIndex] = temp;
// }

// console.log(arr);





// bubble sort

// let arr = [2,3,6,1,4,9];
// for(let i=0;i<arr.length;i++){
//     for(let j = 0;j<arr.length-1-i;j++){
//         if(arr[j]>arr[j+1]){
//             let temp = arr[j];
//             arr[j] = arr[j+1];
//             arr[j+1] = temp;
//         }
//     }
// }

// console.log(arr);




// insertion sort

// let arr = [2,3,6,1,4,9];
// for(let i=1;i<arr.length;i++){
//     for(let j=0;j<i;j++){
//         if(arr[j]>arr[j+1]){
//             let temp = arr[j];
//             arr[j] = arr[j+1];
//             arr[j+1] = temp;
//         }
//     }

// }

// console.log(arr)