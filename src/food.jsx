// export default function Food ({name, price, isTrue}) {
//    if(isTrue === true) {
//     return <p className="default">Food Name : {name} Taka {price}</p>
//    }
//    else {
//     return <p className="default">Food Name : {name} Taka {price}</p>
//    }
// }
// With Ternary Operator
// export default function Food ({name, price, isTrue}) {
//    return isTrue ? <p className="default">Food Name : {name} {price} Taka</p> : <p className="default">Food Name : {name} {price} Taka</p>
// }

// with && Operator
// export default function Food ({name, price, isTrue}) {
//    return isTrue && <p className="default">Food Name : {name} {price} Taka</p>
// }

// With || Operator

// export default function Food ({name, price, isDone}) {
//    return isDone || <p className="default"> Food Name : {name} {price} Taka</p>
// }

export default function Food ({name, price, isTrue}) {
   const prices = price ? price : 2500
   if(isTrue === true) {
    return <p className="default">Food Name : {name} Taka {prices}</p>
   }
   else {
    return <p className="default">Food Name : {name} Taka {prices}</p>
   }
}