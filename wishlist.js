
//  function getQueryParams() {
//             const params = new URLSearchParams(window.location.search);
//             return {
//                 title: params.get('title'),
//                 price: params.get('price'),
//                 image: params.get('image')
//             };
//         }

//         window.onload = function () {
//             const { title, price, image } = getQueryParams();
//             const container = document.getElementById('wishlist');

//             if (title && price && image) {
//                 container.innerHTML = `
//                     <div class="card img-fluid" style="width:200px; margin-bottom: 20px;" id="wishlist-item">
//                         <img class="img-top" src="${decodeURIComponent(image)}" alt="${decodeURIComponent(title)}" style="width: 200px;" height="200px">
//                         <div class="card-body">
//                             <h4 class="card-title">${decodeURIComponent(title)}</h4>
//                             <p>${decodeURIComponent(price)}</p>
//                             <button class="btn btn-secondary" style="border-radius: 15px; background-color:red; border: none;" id="removeBtn">Remove</button>
//                         </div>
//                     </div>
//                 `;

//                 document.getElementById('removeBtn').onclick = function () {
//                     const item = document.getElementById('wishlist-item');
//                     if (item) {
//                         item.remove();
//                     }
//                 };
//             } else {
//                 container.innerText = ' ';
//             }

            
//         };