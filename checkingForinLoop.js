

const products = [
  {
    id: 1,
    name: 'kuta'
  },
  {
    id: 1,
    name: " kutte"
  },
  {
    id: 2,
    name: 'apple'
  },
  {
    id: 2,
    name: 'banana'
  },
  {
    id: 3,
    name: "sudhir"
  },
  {
    id: 3,
    name: 'avinash'
  }
];

const buttons = {
  label: 'hello',
  rol: 'str',
  ssr: 'hello',
  name: 'zero',
  id: 1,
  name: 'hello',
  id: 2,
  name: 'two',
  id: 3,
  name: 'three'
};



function r(obj) {
  for (var key in obj) {
    // console.log('hello');
    // console.log(key)
    if (buttons[key] === 'hello') {

      buttons[key] = 'yellow'
      console.log(buttons[key] )
      
    }
    else {
      console.log(key)
      let k = obj[key]

      console.log(k)
    }
  }
}

// r(products);
r(buttons);
// _____ 

// for in loop specfically designed for object iteration 
// if they have differnt keys then it will iterate over all. 
//  if they have same keys then it will pick last key values pairs to iterate & show its values but ignore their first appeared one 

  // function r(obj) {
  //   for (var key in obj) {
  //    console.log(key)
  //    if (buttons.hasOwnProperty(key)){
  //      console.log("yes we have")
  //    }
     
  //     }
  //   }

// r(buttons); // in object case it gives you key value iteration
// r(products)    // in array case it gives you defalut numering iteration 