const surahSelect = document.getElementById("surahSelect");
const ayahContainer = document.getElementById("ayahContainer");

// Load Surah list
fetch("https://api.alquran.cloud/v1/surah")
    .then(response => response.json())
    .then(data => {
        data.data.forEach(surah => {
            const option = document.createElement("option");
            option.value = surah.number;
            option.textContent = `${surah.number}. ${surah.englishName}`;
            surahSelect.appendChild(option);
        });
    });

// Load Ayahs when Surah selected
surahSelect.addEventListener("change", () => {
    const surahNumber = surahSelect.value;
    ayahContainer.innerHTML = "";

    if (!surahNumber) return;

    fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`)
        .then(response => response.json())
        .then(data => {
            data.data.ayahs.forEach(ayah => {
                const div = document.createElement("div");
                div.className = "ayah";
                div.textContent = `${ayah.text} ۝`;
                ayahContainer.appendChild(div);
            });
        });
});
