
// ==========================================
// CIPHERLAB - CAESAR CIPHER SIMULATOR
// ==========================================


// 1. PENGATURAN AWAL

// Menentukan mode awal program
let mode = "encrypt";

// Menyimpan hasil terakhir
let lastResult = "";


// 2. MENGAMBIL ELEMEN HTML

// Mengambil elemen input pesan
const messageInput = document.getElementById("message");

// Mengambil elemen pengaturan pergeseran
const shiftInput = document.getElementById("shift");

// Mengambil elemen tampilan nilai pergeseran
const shiftValue = document.getElementById("shiftValue");

// Mengambil elemen penghitung karakter
const characterCount = document.getElementById("characterCount");

// Mengambil elemen hasil
const resultBox = document.getElementById("result");

// Mengambil elemen visualisasi
const mappingBox = document.getElementById("mapping");

// Mengambil elemen riwayat
const historyList = document.getElementById("historyList");

// Mengambil tombol enkripsi dan dekripsi
const encryptMode = document.getElementById("encryptMode");
const decryptMode = document.getElementById("decryptMode");

// Mengambil tombol proses dan salin
const processBtn = document.getElementById("processBtn");
const copyBtn = document.getElementById("copyBtn");

// Mengambil tombol hapus riwayat
const clearHistory = document.getElementById("clearHistory");


// 3. MENGATUR MODE PROGRAM

// Fungsi untuk mengubah mode program
function setMode(selectedMode) {

    // Menyimpan mode yang dipilih
    mode = selectedMode;

    // Mengatur tampilan tombol aktif
    encryptMode.classList.toggle("active", mode === "encrypt");
    decryptMode.classList.toggle("active", mode === "decrypt");

    // Mengubah tulisan tombol proses
    document.getElementById("processText").textContent =
        mode === "encrypt" ? "Proses Enkripsi" : "Proses Dekripsi";

    // Mengubah informasi mode hasil
    document.getElementById("resultMode").textContent =
        mode === "encrypt" ? "MODE ENKRIPSI" : "MODE DEKRIPSI";

    // Mengosongkan status salin
    document.getElementById("copyStatus").textContent = "";
}

// Menjalankan mode enkripsi ketika tombol diklik
encryptMode.addEventListener("click", function () {
    setMode("encrypt");
});

// Menjalankan mode dekripsi ketika tombol diklik
decryptMode.addEventListener("click", function () {
    setMode("decrypt");
});


// 4. MENGATUR NILAI SHIFT

// Menampilkan nilai pergeseran ketika slider digerakkan
shiftInput.addEventListener("input", function () {

    // Mengambil nilai dari slider
    let shift = Number(shiftInput.value);

    // Memperbarui angka pada tampilan
    shiftValue.textContent = shift;
});


// 5. MENGHITUNG JUMLAH KARAKTER

// Menghitung karakter setiap kali pengguna mengetik
messageInput.addEventListener("input", function () {

    // Mengambil jumlah karakter pesan
    let totalCharacters = messageInput.value.length;

    // Menampilkan jumlah karakter
    characterCount.textContent = totalCharacters + " karakter";
});


// 6. FUNGSI CAESAR CIPHER

// Fungsi untuk mengenkripsi atau mendekripsi pesan
function caesarCipher(text, shift, selectedMode) {

    // Menentukan arah pergeseran
    let direction = selectedMode === "encrypt" ? shift : -shift;

    // Menyiapkan variabel hasil
    let result = "";

    // Memeriksa setiap karakter dalam pesan
    for (let i = 0; i < text.length; i++) {

        // Mengambil karakter berdasarkan indeks
        let character = text[i];

        // Mengambil kode ASCII karakter
        let code = text.charCodeAt(i);

        // Memeriksa apakah karakter merupakan huruf besar
        if (code >= 65 && code <= 90) {

            // Menghitung posisi huruf besar yang baru
            let newCode = ((code - 65 + direction + 26) % 26) + 65;

            // Mengubah kode menjadi huruf
            result += String.fromCharCode(newCode);

        }

        // Memeriksa apakah karakter merupakan huruf kecil
        else if (code >= 97 && code <= 122) {

            // Menghitung posisi huruf kecil yang baru
            let newCode = ((code - 97 + direction + 26) % 26) + 97;

            // Mengubah kode menjadi huruf
            result += String.fromCharCode(newCode);

        }

        // Mempertahankan karakter selain alfabet
        else {

            result += character;

        }
    }

    // Mengembalikan hasil pemrosesan
    return result;
}


// 7. VISUALISASI PERGESERAN HURUF

// Fungsi untuk menampilkan perubahan setiap huruf
function showMapping(text, shift, selectedMode) {

    // Menyimpan huruf yang sudah ditampilkan
    let usedLetters = [];

    // Mengosongkan visualisasi sebelumnya
    mappingBox.innerHTML = "";

    // Menentukan arah pergeseran
    let direction = selectedMode === "encrypt" ? shift : -shift;

    // Memeriksa setiap karakter pesan
    for (let i = 0; i < text.length; i++) {

        // Mengambil karakter saat ini
        let letter = text[i];

        // Mengabaikan karakter yang bukan huruf
        if (!/[a-z]/i.test(letter)) {
            continue;
        }

        // Mengubah huruf menjadi huruf besar
        let upperLetter = letter.toUpperCase();

        // Menghindari huruf yang ditampilkan berulang
        if (usedLetters.includes(upperLetter)) {
            continue;
        }

        // Menambahkan huruf ke daftar
        usedLetters.push(upperLetter);

        // Menghitung huruf hasil pergeseran
        let converted = caesarCipher(
            upperLetter,
            shift,
            selectedMode
        );

        // Membuat elemen visualisasi
        let item = document.createElement("div");

        // Memberikan class untuk tampilan CSS
        item.className = "mapping-item";

        // Mengatur jeda animasi setiap huruf
        item.style.animationDelay = `${usedLetters.length * 0.06}s`;

        // Membuat elemen huruf awal
        let originalLetter = document.createElement("strong");

        // Menampilkan perubahan huruf
        originalLetter.textContent = upperLetter + " → " + converted;

        // Membuat elemen informasi pergeseran
        let shiftInfo = document.createElement("span");

        // Menampilkan nilai pergeseran
        shiftInfo.textContent =
            "Pergeseran " + (direction > 0 ? "+" : "") + direction;

        // Menggabungkan elemen
        item.append(originalLetter, shiftInfo);

        // Memasukkan hasil ke dalam visualisasi
        mappingBox.appendChild(item);
    }

    // Menampilkan pesan jika tidak ada huruf
    if (usedLetters.length === 0) {

        let empty = document.createElement("div");

        empty.className = "mapping-empty";

        empty.textContent =
            "Tidak ada huruf alfabet untuk divisualisasikan.";

        mappingBox.appendChild(empty);
    }
}


// 8. MENAMPILKAN HASIL

// Fungsi untuk menampilkan hasil pemrosesan
function displayResult(result) {

    // Mengosongkan hasil sebelumnya
    resultBox.innerHTML = "";

    // Membuat elemen hasil baru
    let resultText = document.createElement("div");

    // Memberikan class animasi
    resultText.className = "animated-result";

    // Memasukkan hasil dengan aman
    resultText.textContent = result;

    // Menampilkan hasil pada halaman
    resultBox.appendChild(resultText);

    // Mengaktifkan tombol salin
    copyBtn.disabled = false;
}


// 9. MENYIMPAN RIWAYAT

// Fungsi untuk menyimpan hasil ke LocalStorage
function saveHistory(original, result, shift, selectedMode) {

    try {

        // Mengambil riwayat yang sudah tersimpan
        let history = JSON.parse(
            localStorage.getItem("cipherHistory")
        ) || [];

        // Membuat data aktivitas baru
        let newHistory = {

            original: original,

            result: result,

            shift: shift,

            mode: selectedMode,

            date: new Date().toLocaleString("id-ID")

        };

        // Menambahkan aktivitas baru ke urutan pertama
        history.unshift(newHistory);

        // Membatasi jumlah riwayat menjadi 20
        history = history.slice(0, 20);

        // Menyimpan data riwayat
        localStorage.setItem(
            "cipherHistory",
            JSON.stringify(history)
        );

        // Memperbarui tampilan riwayat
        displayHistory();

    } catch (error) {

        console.error("Gagal menyimpan riwayat:", error);

        alert("Riwayat tidak dapat disimpan di browser ini.");

    }
}


// 10. MENAMPILKAN RIWAYAT

// Fungsi untuk menampilkan seluruh riwayat
function displayHistory() {

    try {

        // Mengambil data riwayat
        let history = JSON.parse(
            localStorage.getItem("cipherHistory")
        ) || [];

        // Mengosongkan tampilan sebelumnya
        historyList.innerHTML = "";

        // Memeriksa apakah riwayat masih kosong
        if (history.length === 0) {

            // Membuat elemen riwayat kosong
            let empty = document.createElement("div");

            empty.className = "history-empty";

            let icon = document.createElement("span");
            icon.textContent = "◷";

            let message = document.createElement("p");
            message.textContent = "Belum ada aktivitas yang tersimpan.";

            empty.append(icon, message);

            historyList.appendChild(empty);

            return;
        }

        // Menampilkan setiap aktivitas
        history.forEach(function (item) {

            // Membuat kartu riwayat
            let card = document.createElement("div");

            card.className = "history-item";

            // Membuat bagian atas kartu
            let top = document.createElement("div");

            top.className = "history-top";

            // Membuat label mode
            let badge = document.createElement("span");

            badge.className = "history-badge";

            badge.textContent =
                (item.mode === "encrypt" ? "ENKRIPSI" : "DEKRIPSI")
                + " | SHIFT " + item.shift;

            // Membuat tanggal
            let date = document.createElement("span");

            date.className = "history-date";

            date.textContent = item.date;

            top.append(badge, date);

            // Membuat informasi pesan awal
            let original = document.createElement("p");

            original.textContent = "Pesan awal: " + item.original;

            // Membuat informasi hasil
            let result = document.createElement("p");

            result.textContent = "Hasil: " + item.result;

            // Menggabungkan seluruh bagian kartu
            card.append(top, original, result);

            // Menampilkan kartu pada halaman
            historyList.appendChild(card);

        });

    } catch (error) {

        console.error("Gagal membaca riwayat:", error);

        historyList.textContent =
            "Riwayat tidak dapat dibaca.";

    }
}


// 11. TOMBOL PROSES

// Menjalankan program ketika tombol proses diklik
processBtn.addEventListener("click", function () {

    // Mengambil pesan dari input
    let original = messageInput.value;

    // Mengambil nilai pergeseran
    let shift = Number(shiftInput.value);

    // Memeriksa apakah pesan kosong
    if (original.trim() === "") {

        alert("Silakan masukkan pesan terlebih dahulu!");

        messageInput.focus();

        return;
    }

    // Memeriksa apakah nilai shift valid
    if (!Number.isInteger(shift) || shift < 1 || shift > 25) {

        alert("Pergeseran harus berada antara 1 sampai 25!");

        return;
    }

    // Memproses pesan
    lastResult = caesarCipher(original, shift, mode);

    // Menampilkan hasil
    displayResult(lastResult);

    // Memperbarui visualisasi
    showMapping(original, shift, mode);

    // Menyimpan aktivitas
    saveHistory(original, lastResult, shift, mode);

    // Mengubah informasi mode
    document.getElementById("resultMode").textContent =
        mode === "encrypt" ? "ENKRIPSI BERHASIL" : "DEKRIPSI BERHASIL";

    // Mengosongkan status salin sebelumnya
    document.getElementById("copyStatus").textContent = "";

});


// 12. TOMBOL SALIN HASIL

// Fungsi untuk menyalin hasil ke clipboard
copyBtn.addEventListener("click", async function () {

    // Memeriksa apakah hasil tersedia
    if (lastResult === "") {

        alert("Belum ada hasil untuk disalin!");

        return;
    }

    try {

        // Menyalin teks hasil
        await navigator.clipboard.writeText(lastResult);

        // Menampilkan pemberitahuan berhasil
        document.getElementById("copyStatus").textContent =
            "✓ Hasil berhasil disalin!";

    } catch (error) {

        // Menampilkan pesan jika clipboard tidak tersedia
        document.getElementById("copyStatus").textContent =
            "Gagal menyalin. Pastikan website dijalankan melalui Live Server.";

    }

});


// 13. TOMBOL HAPUS RIWAYAT

// Menjalankan proses penghapusan riwayat
clearHistory.addEventListener("click", function () {

    // Memeriksa apakah riwayat tersedia
    let history = JSON.parse(
        localStorage.getItem("cipherHistory")
    ) || [];

    // Memberikan pesan jika belum ada riwayat
    if (history.length === 0) {

        alert("Belum ada riwayat untuk dihapus!");

        return;
    }

    // Meminta konfirmasi pengguna
    let confirmation = confirm(
        "Apakah kamu yakin ingin menghapus seluruh riwayat?"
    );

    // Menghapus riwayat jika disetujui
    if (confirmation) {

        localStorage.removeItem("cipherHistory");

        displayHistory();

    }

});


// 14. MENJALANKAN RIWAYAT SAAT WEBSITE DIBUKA

// Menampilkan riwayat yang sudah tersimpan
displayHistory();


// 15. MENAMPILKAN MODE AWAL

// Mengatur tampilan awal menjadi enkripsi
setMode("encrypt");
