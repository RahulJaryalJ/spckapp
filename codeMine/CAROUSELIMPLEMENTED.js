let carouselPosition;
let halfContainer;
let currentItem;

function getCPostion(){
  carouselPosition= [];
  document.querySelectorAll('.text').forEach(function(div) {
    carouselPosition.push([div.offsetTop, div.offsetTop+ div.offsetHeight]);
    
    // clientHeight inclued height & padding css property 
    //  offsetHeight included padding and border and height of content 
    // scrollHeight for full content height container 
  });
  halfContainer= document.querySelector('.main_texter').offsetHeight/2;
}

console.log(carouselPosition);
 getCPostion();

//  let clheight =   document.querySelector('.main_texter'  ).clientHeight;
//  let offHeigt =   document.querySelector('.main_texter'  ).offsetHeight;

//  console.log(clheight, offHeigt)




function goCarousel(direction){
    let currentScrollTop= document.querySelector('.main_texter'  ).scrollTop;
  
     let currentScrollBottom= currentScrollTop+ document.querySelector('.main_texter').offsetHeight;
  
    if(currentScrollTop===0 && direction === 'next'){
    currentItem= 1;
    } else if( 
    currentScrollBottom === document.querySelector('.main_texter').scrollHeight && direction ==='previous') {
      currentItem= carouselPosition.length-2;
    }
    else{
      let middlePosition= currentScrollTop+halfContainer;
      
      for(let i=0; i<carouselPosition.length; i++){
        
        if(middlePosition> carouselPosition[i][0] && middlePosition< carouselPosition[i][1]){
          currentItem= i;
          if(direction==='next'){
            currentItem++;
          }
          else if(direction==='previous'){
            currentItem--;
          }
        }
      }
    }
    document.getElementById('tContainer').scrollTo({
      top: carouselPosition[currentItem][0],
      behaviour : 'smooth'
    });
    
  }
    window.addEventListener('resize', getCPostion);
  
  console.log('well done');
  
  
  
