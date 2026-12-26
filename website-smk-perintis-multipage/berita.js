
// DATA BERITA SEKOLAH

const newsData = [

    {
        image: "images/Sosialisasi-2.jpg",
        category: "KEGIATAN EDUKASI",
        title: "Kegiatan Sosialisasi Anti Bullying",
        date: "7 Desember 2026",
        description: `SMP-SMK Perintis 29 Gelar Sosialisasi Anti-Bullying Bersama KP3A.

SEMARANG – SMP-SMK Perintis 29 menggelar kegiatan Sosialisasi Pencegahan dan Penanganan Bullying pada Senin, 7 Desember 2026. Kegiatan yang berlangsung di aula sekolah ini diikuti oleh seluruh siswa, guru, dan tenaga kependidikan sebagai upaya menciptakan lingkungan belajar yang aman, nyaman, dan bebas dari perundungan.Sosialisasi ini menghadirkan narasumber Andrian Agil Waskito, S.Psi dari KP3A. Dalam pemaparannya, beliau menjelaskan berbagai bentuk bullying, mulai dari fisik, verbal, relasional, hingga cyberbullying yang marak terjadi di media sosial.Andrian Agil Waskito, S.Psi juga menekankan dampak serius bullying terhadap kesehatan mental korban, seperti menurunnya rasa percaya diri, kecemasan, hingga depresi. Oleh karena itu, siswa diajak untuk lebih peka, berempati, dan berani melapor apabila melihat atau mengalami tindakan perundungan.“Jangan menjadi penonton. Jadilah upstander yang berani membela teman dan melaporkan kepada guru. Satu laporan kecil dari kalian bisa menyelamatkan teman kalian dari dampak yang besar,” pesan Andrian di hadapan para siswa.Kepala SMP-SMK Perintis 29 dalam sambutannya menyampaikan apresiasi kepada KP3A atas pendampingan yang diberikan. Pihak sekolah berkomitmen penuh untuk mewujudkan sekolah ramah anak dan menindak tegas segala bentuk bullying di lingkungan sekolah.Kegiatan berlangsung interaktif melalui sesi tanya jawab dan diskusi. Para siswa tampak antusias bertanya seputar cara menghadapi perundungan dan menjaga pertemanan yang sehat.Melalui sosialisasi ini, SMP-SMK Perintis 29 berharap budaya positif dan saling menghargai dapat terus tumbuh di kalangan siswa..`
    },

    {
        image: "images/perjusa1.jpg",
        category: "EKSTRAKULIKULER",
        title: "Kegiatan Sekolah",
        date: "11 Desember 2026",
        description: `Peserta didik program keahlian TKJ melaksanakan kegiatan praktik pembelajaran jaringan komputer.

Melalui kegiatan PERJUSA (Perkemahan Jum'at - Sabtu) , peserta didik diharapkan mampu menerapkan nilai-nilai Dasa Darma Pramuka dalam kehidupan sehari-hari, memiliki rasa percaya diri, meningkatkan kepedulian sosial, serta menjadi generasi muda yang berkarakter, berjiwa nasionalis, dan berakhlak mulia.

PERSAMI SMK PERINTIS 29 01 SEMARANG – Membentuk Generasi Mandiri, Disiplin, Berkarakter, dan Berjiwa Kepemimpinan..`
    },

    {
        image: "images/prestasi.jpg",
        category: "PRESTASI",
        title: "Prestasi Peserta Didik",
        date: "",
        description: `Sekolah terus memberikan dukungan kepada peserta didik untuk mengembangkan potensi dan prestasi.

Berbagai kegiatan akademik dan nonakademik menjadi bagian dari pengembangan karakter siswa.`
    },

    {
        image: "images/UPACARA.jpg",
        category: "KEGIATAN SEKOLAH",
        title: "Kegiatan Upacara Bendera Hari Guru",
        date: "25 November 2026",
        description: `Melalui kegiatan ini, diharapkan seluruh peserta didik semakin menghargai peran guru, memiliki semangat belajar yang tinggi, serta memahami pentingnya pendidikan dalam membangun masa depan bangsa.`
    },

    

];


// MENAMPILKAN KARTU BERITA

const newsGrid = document.getElementById("newsGrid");

newsData.forEach((news, index) => {

    const card = document.createElement("article");

    card.className = "news-card";

    card.innerHTML = `
        <div class="news-photo"
             role="button"
             tabindex="0"
             aria-label="Lihat detail ${news.title}"
             onclick="showNews(${index})"
             onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showNews(${index})}">

            <img src="${news.image}" alt="${news.title}">

            <span class="photo-button">
                Lihat Foto +
            </span>

        </div>

        <div class="news-info">

            <span>${news.category}</span>

            <h3>${news.title}</h3>

            <p>${news.date}</p>

        </div>
    `;

    newsGrid.appendChild(card);

});


// MEMBUKA FOTO DAN KETERANGAN

function showNews(index) {

    const news = newsData[index];

    document.getElementById("modalImage").src = news.image;

    document.getElementById("modalImage").alt = news.title;

    document.getElementById("modalCategory").textContent =
        news.category;

    document.getElementById("modalTitle").textContent =
        news.title;

    document.getElementById("modalDate").textContent =
        news.date;

    document.getElementById("modalDescription").textContent =
        news.description;

    document.getElementById("newsModal").classList.add("active");

    document.body.style.overflow = "hidden";

}


// MENUTUP POPUP

function closeNews() {

    document.getElementById("newsModal").classList.remove("active");

    document.body.style.overflow = "";

}


// KLIK DI LUAR FOTO

document.getElementById("newsModal").addEventListener("click", function(e) {

    if (e.target === this) {
        closeNews();
    }

});


// TOMBOL ESC

document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {
        closeNews();
    }

});
