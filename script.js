// Callback in js 

function callback(){

    
    console.log("task is completed") ;

    function pp(){
           console.log("whats mistake here") ;

           function xyz(){
              console.log("Backend is interesting") ;
           }
           
           xyz();
    }

    

    pp();
}

var add = function(a,b,callback){
    var result = a + b ; 
    console.log(result);
    callback();
}

add(4,50,callback) ;