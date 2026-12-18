// 50 data produk. Tambah/hapus produk cukup dengan menambah/menghapus satu baris { ... }.
// Gambar sementara memakai placeholder online. Ganti dengan foto asli, misalnya image: "img/rtx4060.jpg".
const img = t => `https://placehold.co/600x420/0d1224/22d3ee/png?text=${encodeURIComponent(t)}`;

const products = [
    // Processor
    { name: "Intel Core i5-14400F", description: "10 core, turbo 4.7GHz. Pilihan hemat untuk PC gaming.", category: "Processor", image: img("Core i5-14400F"), price: 3299000 },
    { name: "Intel Core i7-14700K", description: "20 core unlocked, tenaga besar untuk gaming dan kreator.", category: "Processor", image: img("Core i7-14700K"), price: 6399000 },
    { name: "AMD Ryzen 5 7600X", description: "6 core AM5, kencang untuk gaming 1080p.", category: "Processor", image: img("Ryzen 5 7600X"), price: 3899000 },
    { name: "AMD Ryzen 7 7800X3D", description: "Teknologi 3D V-Cache, salah satu CPU gaming terbaik.", category: "Processor", image: img("Ryzen 7 7800X3D"), price: 6899000 },
    { name: "AMD Ryzen 9 7950X", description: "16 core untuk rendering dan multitasking berat.", category: "Processor", image: img("Ryzen 9 7950X"), price: 9499000 },
    // Motherboard
    { name: "ASUS PRIME B760M-A WiFi D4", description: "Socket LGA1700, DDR4, WiFi 6, ukuran mATX.", category: "Motherboard", image: img("PRIME B760M-A"), price: 2399000 },
    { name: "MSI MAG B650 Tomahawk WiFi", description: "AM5 DDR5 dengan VRM kuat dan WiFi 6E.", category: "Motherboard", image: img("MAG B650 Tomahawk"), price: 3799000 },
    { name: "Gigabyte B550 AORUS Elite V2", description: "AM4 PCIe 4.0, andalan rakit Ryzen seri 5000.", category: "Motherboard", image: img("B550 AORUS Elite"), price: 2199000 },
    { name: "ASUS ROG Strix Z790-E Gaming WiFi", description: "Flagship Z790 DDR5, overclock dan fitur lengkap.", category: "Motherboard", image: img("ROG Strix Z790-E"), price: 6999000 },
    { name: "ASRock A620M Pro RS", description: "Papan AM5 terjangkau untuk build DDR5 hemat.", category: "Motherboard", image: img("A620M Pro RS"), price: 1649000 },
    // VGA
    { name: "MSI GeForce RTX 4060 Ventus 2X", description: "8GB GDDR6 dengan DLSS 3, ideal gaming 1080p.", category: "VGA", image: img("RTX 4060 Ventus"), price: 5199000 },
    { name: "ASUS Dual RTX 4070 Super 12GB", description: "12GB GDDR6X, mulus untuk gaming 1440p.", category: "VGA", image: img("RTX 4070 Super"), price: 10499000 },
    { name: "Gigabyte RTX 4070 Ti Super Gaming OC", description: "16GB GDDR6X, siap gaming 4K dan ray tracing.", category: "VGA", image: img("RTX 4070 Ti Super"), price: 15999000 },
    { name: "Sapphire Pulse RX 7800 XT 16GB", description: "16GB GDDR6, nilai terbaik untuk gaming 1440p.", category: "VGA", image: img("RX 7800 XT Pulse"), price: 8999000 },
    { name: "PowerColor Hellhound RX 7600 8GB", description: "Kartu grafis AMD hemat untuk gaming 1080p.", category: "VGA", image: img("RX 7600 Hellhound"), price: 4299000 },
    // RAM
    { name: "Corsair Vengeance DDR5 16GB 5600MHz", description: "Kit 2x8GB, performa DDR5 untuk harian dan gaming.", category: "RAM", image: img("Vengeance DDR5 16GB"), price: 1199000 },
    { name: "Corsair Vengeance DDR5 32GB 6000MHz", description: "Kit 2x16GB, cocok untuk multitasking dan kreator.", category: "RAM", image: img("Vengeance DDR5 32GB"), price: 2299000 },
    { name: "G.Skill Trident Z5 RGB 32GB 6400MHz", description: "DDR5 kencang dengan lampu RGB yang menawan.", category: "RAM", image: img("Trident Z5 RGB"), price: 2899000 },
    { name: "Kingston Fury Beast DDR4 16GB 3200MHz", description: "RAM DDR4 stabil dan terjangkau, plug and play.", category: "RAM", image: img("Fury Beast DDR4"), price: 649000 },
    { name: "TeamGroup T-Force Delta RGB 16GB 3600MHz", description: "DDR4 RGB dengan tampilan lebar dan latensi rendah.", category: "RAM", image: img("T-Force Delta RGB"), price: 799000 },
    // Storage
    { name: "Samsung 980 Pro 1TB NVMe", description: "SSD PCIe 4.0 dengan kecepatan baca hingga 7.000MB/s.", category: "Storage", image: img("Samsung 980 Pro"), price: 1899000 },
    { name: "WD Black SN850X 2TB NVMe", description: "SSD gaming 2TB, loading game jadi sangat cepat.", category: "Storage", image: img("WD Black SN850X"), price: 3299000 },
    { name: "Crucial P3 Plus 500GB NVMe", description: "SSD NVMe PCIe 4.0 ekonomis untuk sistem operasi.", category: "Storage", image: img("Crucial P3 Plus"), price: 749000 },
    { name: "Seagate Barracuda 2TB HDD", description: "Hard disk 7200 RPM untuk penyimpanan data besar.", category: "Storage", image: img("Barracuda 2TB"), price: 849000 },
    { name: "Kingston NV2 1TB NVMe", description: "SSD M.2 1TB hemat, upgrade cepat dari HDD.", category: "Storage", image: img("Kingston NV2 1TB"), price: 899000 },
    // PSU
    { name: "Corsair RM750e 750W 80+ Gold", description: "Fully modular, senyap, efisien untuk build gaming.", category: "PSU", image: img("Corsair RM750e"), price: 1799000 },
    { name: "Seasonic Focus GX-850 850W Gold", description: "PSU premium dengan garansi panjang dan daya stabil.", category: "PSU", image: img("Focus GX-850"), price: 2399000 },
    { name: "Cooler Master MWE 650W Bronze", description: "PSU 650W andal untuk PC kelas menengah.", category: "PSU", image: img("MWE 650W"), price: 849000 },
    { name: "MSI MAG A650BN 650W Bronze", description: "Efisien, terjangkau, cocok untuk build entry gaming.", category: "PSU", image: img("MAG A650BN"), price: 799000 },
    { name: "Thermaltake Toughpower GF1 750W", description: "80+ Gold dengan kabel modular dan konektor PCIe 5.0.", category: "PSU", image: img("Toughpower GF1"), price: 1599000 },
    // Casing
    { name: "NZXT H510 Flow", description: "Casing mid-tower dengan airflow baik dan kabel rapi.", category: "Casing", image: img("NZXT H510 Flow"), price: 1299000 },
    { name: "Lian Li Lancool 216", description: "Dua kipas besar, pendinginan maksimal dan mesh depan.", category: "Casing", image: img("Lancool 216"), price: 1799000 },
    { name: "Corsair 4000D Airflow", description: "Desain klasik, ruang luas, manajemen kabel mudah.", category: "Casing", image: img("Corsair 4000D"), price: 1399000 },
    { name: "Cooler Master NR200P Mini-ITX", description: "Casing kecil dan portabel untuk build kompak.", category: "Casing", image: img("NR200P"), price: 1699000 },
    { name: "Fractal Design North", description: "Panel kayu walnut yang elegan, airflow tetap bagus.", category: "Casing", image: img("Fractal North"), price: 2499000 },
    // Monitor
    { name: "LG UltraGear 27GP850-B 27 inci", description: "QHD 165Hz Nano IPS, respons 1ms untuk gaming.", category: "Monitor", image: img("LG UltraGear 27"), price: 4999000 },
    { name: "Samsung Odyssey G5 32 inci Curved", description: "QHD 165Hz layar lengkung untuk imersi gaming.", category: "Monitor", image: img("Odyssey G5 32"), price: 4299000 },
    { name: "ASUS TUF Gaming VG249Q1A 24 inci", description: "Full HD 165Hz IPS, pilihan hemat untuk kompetitif.", category: "Monitor", image: img("TUF VG249Q1A"), price: 1999000 },
    { name: "MSI Optix G274 27 inci", description: "Full HD 144Hz IPS dengan warna akurat.", category: "Monitor", image: img("MSI Optix G274"), price: 2299000 },
    { name: "Dell UltraSharp U2723QE 27 inci 4K", description: "4K IPS Black dengan USB-C hub untuk kerja kreatif.", category: "Monitor", image: img("UltraSharp U2723QE"), price: 7999000 },
    // Keyboard
    { name: "Keychron K8 Pro Wireless", description: "Mechanical TKL hot-swap, Bluetooth, kompatibel Mac dan Windows.", category: "Keyboard", image: img("Keychron K8 Pro"), price: 1799000 },
    { name: "Logitech G913 TKL Lightspeed", description: "Mechanical low-profile nirkabel dengan RGB per tombol.", category: "Keyboard", image: img("Logitech G913 TKL"), price: 3299000 },
    { name: "Razer Huntsman Mini 60%", description: "Keyboard 60% kompak dengan optical switch cepat.", category: "Keyboard", image: img("Huntsman Mini"), price: 1699000 },
    { name: "Corsair K70 RGB Pro", description: "Mechanical full-size, rangka aluminium, polling 8.000Hz.", category: "Keyboard", image: img("Corsair K70 Pro"), price: 2099000 },
    { name: "Rexus Daxa M84 Hot-swap", description: "Mechanical 75% hot-swap harga bersahabat.", category: "Keyboard", image: img("Rexus Daxa M84"), price: 599000 },
    // Mouse
    { name: "Logitech G Pro X Superlight 2", description: "Mouse nirkabel ultra ringan, favorit pemain esports.", category: "Mouse", image: img("G Pro X Superlight 2"), price: 2499000 },
    { name: "Razer DeathAdder V3 HyperSpeed", description: "Ergonomis, nirkabel, sensor presisi 30K DPI.", category: "Mouse", image: img("DeathAdder V3"), price: 1299000 },
    { name: "SteelSeries Aerox 3 Wireless", description: "Mouse 59 gram dengan desain honeycomb dan baterai awet.", category: "Mouse", image: img("Aerox 3 Wireless"), price: 1099000 },
    { name: "Corsair Dark Core RGB Pro", description: "Mouse nirkabel dengan sensor 18K DPI dan grip nyaman.", category: "Mouse", image: img("Dark Core RGB Pro"), price: 1249000 },
    { name: "Logitech G304 Lightspeed", description: "Mouse nirkabel entry gaming yang tahan lama dan murah.", category: "Mouse", image: img("Logitech G304"), price: 449000 }
];
