function goToCart() {
      const title = encodeURIComponent("Xiaomi 14 CIVI");
      const price = encodeURIComponent("₹42,499");
      const image = encodeURIComponent("307339_12_rn1vf7.webp");
      window.location.href = `cart.html?title=${title}&price=${price}&image=${image}`;
    }

    function goToWishlist() {
      const title = encodeURIComponent("Xiaomi 14 CIVI");
      const price = encodeURIComponent("₹42,499");
      const image = encodeURIComponent("307339_12_rn1vf7.webp");
      window.location.href = `wishlist.html?title=${title}&price=${price}&image=${image}`;
    }



function goToCart() {
    const item = {
        name: "Xiaomi 14 CIVI",
        price: 42499,
        image: "./307339_12_rn1vf7.webp"
    };
    localStorage.setItem("cartItem", JSON.stringify(item));
    window.location.href = "cart.html";
}

