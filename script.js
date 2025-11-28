// 20 Baju Trending
const trending = [
    "Casual T-Shirt Oversize",
    "Crop Top Streetwear",
    "Blouse Minimalist Short",
    "Kaos Monochrome Trendy",
    "T-Shirt Graphic Bold",
    "Kaos Premium Cotton",
    "Kaos Sporty Dryfit",
    "Kaos Retro 90s Print",
    "Kemeja Pendek Linen",
    "Kaos Korean Style",
    "Blouse Ruffle Modern",
    "Kaos Summer Breeze",
    "Kaos Pastel Aesthetic",
    "Kaos Basic High Quality",
    "Kaos V-Neck Casual",
    "Kaos Warna Earth Tone",
    "Kaos Hoodie Pendek",
    "Kaos Japanese Graphic",
    "Kaos Tie Dye",
    "Kaos Elegant Minimalist"
];

// 10 Baju Tambahan
const extra = [
    "Kaos Simple Daily",
    "Kaos Raglan Pendek",
    "Kaos Soft Cotton",
    "Kaos Santai Summer",
    "Kaos Kancing Depan",
    "Kemeja Pendek Casual",
    "Blouse Elegant Soft",
    "Kaos Aesthetic Indie",
    "Kaos Fashion Street",
    "Kaos Harian Wanita"
];

// Fungsi untuk membuat card baju
function generateCards(list, startIndex, containerId, type) {
    const container = document.getElementById(containerId);

    list.forEach((name, i) => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = `https://source.unsplash.com/400x500/?${type},fashion,${i + startIndex}`;
        img.alt = name;

        const title = document.createElement("h3");
        title.textContent = name;

        const link = document.createElement("a");
        link.href = "https://unsplash.com/s/photos/tshirt-fashion";
        link.target = "_blank";
        link.className = "btn";
        link.textContent = "Lihat Detail";

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(link);

        container.appendChild(card);
    });
}

// Generate otomatis
window.onload = () => {
    generateCards(trending, 0, "trending-grid", "tshirt");
    generateCards(extra, 30, "e
