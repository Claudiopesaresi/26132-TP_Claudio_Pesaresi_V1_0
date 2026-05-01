const args = process.argv.slice(2); //descarto los dos primeros argumentos que son posiciones

//console.log(args.length)
//console.log(args[0])
//console.log(args[1])
//console.log(args[2])
//console.log(args[3])
//console.log(args[4])
//
// let url = 'https://fakestoreapi.com'
//
/*
let config = {
    method: 'GET',
}
*/

/// Traer productos - GET - TODOS
function obtenerTODOS (endpoint,config) {

    return new Promise((res, rej) => {

        let lectura=0;

        fetch(endpoint, config)
        
        .then((response) => {
            lectura=response.status
            return response.json()
        })
        
        .then((data) => {
            if(lectura==200){

                const productos = data.map((prd) => ({
                    id: prd.id,
                    title: prd.title,
                    price: prd.price,
                    // description: prd.description,
                    category: prd.category,
                    //image: prd.image,
                    rating: prd.rating
                }));
                res(productos);

            }else{
                rej(new Error(`Tarea asincronica fallida - Error ${lectura}` ))
            }
        })

        .catch(error => rej(error))

    })
}



/// Traer productos - GET - UNO
function obtenerUNO (endpoint, config) {

    return new Promise((res, rej) => {

        let lectura=0;

        fetch(endpoint, config)
        
        .then((response) => {
            lectura=response.status
            return response.json()
        })
        
        .then((data) => {

            if(lectura==200){
                const productx = [data['id'] , data['title'] , data['price'], data['category'], data['rating']]
                res(productx)
            }else{
                rej(new Error(`Tarea asincronica fallida - Error ${lectura}` ))
            }
        })

        .catch(error => rej(error))

    })
}

/// Agregar producto - POST - UNO
function agregarUNO (endpoint, config){

    return new Promise((res, rej) => {

        let lectura=0;

        fetch(endpoint, config)
           
            .then((response) => {
                lectura=response.status
                return response.json()
            })
            
            .then((data) => {

                if(lectura==201){
                    const productx = [data['id'] , data['title'] , data['price'], data['category'], data['rating']]
                    res(productx)
                }else{
                    rej(new Error(`Tarea asincronica fallida - Error ${lectura}` ))
                }
            })
            
            .catch(error => rej(error))

        }

    )
}

/// Eliminar producto - DELETE - UNO
function eliminarUNO (endpoint, config){

    return new Promise((res, rej) => {

        let lectura=0;

        fetch(endpoint, config)
           
            .then((response) => {
                lectura=response.status

                // console.log(lectura)

                return response.json()
            })
            
            .then((data) => {

                if(lectura==200){
                    const productx = [data['id'] , data['title'] , data['price'], data['category'], data['rating']]
                    res(productx)
                }else{
                    rej(new Error(`Tarea asincronica fallida - Error ${lectura}` ))
                }
            })
            
            .catch(error => rej(error))

        }

    )

}

console.log("Proceso iniciado")

if (args.length < 2){

    console.log("Argumentos insuficientes")
    // salir y no hacer nada
    
}else{

    switch(args[0].toUpperCase()){

        case 'GET':

            let config = {
                method: 'GET',
            }
            
            if (args[1].toUpperCase()=="PRODUCTS" && args[1].length==8)  {

                obtenerTODOS('https://fakestoreapi.com/products', config)  
                .then(productos => {
                    console.table(productos);
                })
                .catch(error => {
                    console.log(error);
                })
                .finally(() => console.log("Proceso terminado"));
            } else if (args[1].length>8){

                const arg_full = args[1]
                const arg_barra = arg_full[8]      
                const arg_resto = arg_full.slice(9,arg_full.length)

                if ((arg_barra==="/") && (arg_resto == Number(arg_resto))) {

                    obtenerUNO('https://fakestoreapi.com/products/'+arg_resto, config)  
                    .then(productos => {
                        console.log('Id........:' + productos[0])
                        console.log('Title.....:' + productos[1])
                        console.log('Price.....:' + productos[2])                       
                        console.log('Category..:' + productos[3])
                    })
                    .catch(error => {
                        console.log(error);
                    })
                    .finally(() => console.log("Proceso terminado"));

                } else {
                  console.log("Argumentos incorrectos")
                 }
 
            } else{
                console.log("Argumentos incorrectos")
            }

            break;

        case 'POST':

            if (args.length === 5){

                const arg_inicial = args[1].toUpperCase()
                const arg_title = args[2]
                const arg_price = args[3]
                const arg_categ = args[4]

                if ((arg_inicial==="PRODUCTS") && (arg_price == Number(arg_price))) {

                    const ins_product = { title: arg_title, price: arg_price, category:arg_categ };
                        
                    let config = { method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(ins_product)
                    }

                    agregarUNO('https://fakestoreapi.com/products', config)  
                    
                    .then(productos => {
                        console.log('Id........:' + productos[0])
                        console.log('Title.....:' + productos[1])
                        console.log('Price.....:' + productos[2])
                        console.log('Category..:' + productos[3])

                        console.log("> > >   PRODUCTO AGREGADO CORRECTAMENTE !!!   < < <");
                    })
                    
                    .catch(error => {
                        console.log(error);
                    })
                    .finally(() => console.log("Proceso terminado"));

                } else {
                  console.log("Argumentos incorrectos")
                 }
 
            } else {
                console.log("Argumentos incorrectos post")
            }

            break;

        case 'DELETE':

            if (args[1].length>8){

                const arg_full = args[1]
                const arg_inicial = arg_full.slice(0,9).toUpperCase()
                const arg_resto = arg_full.slice(9,arg_full.length)
                let config = { method: 'DELETE' }

                if ((arg_inicial==="PRODUCTS/") && (arg_resto == Number(arg_resto))) {

                    eliminarUNO('https://fakestoreapi.com/products/'+arg_resto, config)  
                    
                    .then(productos => {
                        console.log('Id........:' + productos[0])
                        console.log('Title.....:' + productos[1])
                        console.log('Price.....:' + productos[2])
                        console.log('Category..:' + productos[3])

                        console.log("> > >   PRODUCTO ELIMINADO CORRECTAMENTE !!!   < < <");
                    })
                    
                    .catch(error => {
                        console.log(error);
                    })
                    .finally(() => console.log("Proceso terminado"));

                } else {
                  console.log("Argumentos incorrectos")
                 }
 
            } else {
                console.log("Argumentos incorrectos")
            }

            break;
        //case 'PUT':
        //    console.log(`Modificamos el item con id: ${args[1]} satisfactoriamente!`)
        //    break;
        default :
            console.log('Comando no reconocido.')
            break;

    }

}



