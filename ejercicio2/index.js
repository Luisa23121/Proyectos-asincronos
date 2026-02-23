// Función para obtener un post individual por ID (devuelve una promesa)
function obtenerPostPorId(id) {
  const url = `https://jsonplaceholder.typicode.com/posts/${id}`;
  return fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`Error en post ${id}: ${res.status}`);
      return res.json();
    });
}

// Función que obtiene todos los posts del 10 al 98 en paralelo
function obtenerTodosLosPosts() {
  // Generamos un array con los IDs del 10 al 98
  const ids = [];
  for (let i = 10; i <= 98; i++) {
    ids.push(i);
  }
  
  // Creamos un array de promesas llamando a obtenerPostPorId para cada ID
  const promesas = ids.map(id => obtenerPostPorId(id));
  
  // Promise.all recibe un array de promesas y devuelve una nueva promesa
  // que se resuelve cuando todas las promesas del array se resuelven,
  // o se rechaza si alguna falla.
  return Promise.all(promesas);
}

// Consumimos la promesa
obtenerTodosLosPosts()
 .then(posts => {
  console.log(`✅ Se obtuvieron ${posts.length} posts`);
  for (let i = 0; i < posts.length; i++) {
    console.log(`Post ${posts[i].id}: ${posts[i].title}`);
  }
})
  .catch(error => {
    console.error('❌ Error en alguna petición:', error);
  });