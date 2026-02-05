const $drop = document.querySelector(".dragbox");
const $title = document.querySelector(".dragbox h1");
const $reset = document.querySelector("#reset");

$drop.ondragover = (e) => {
    e.preventDefault(); // drop 가능하게 함
};

$drop.ondragenter = (e) => {
    e.preventDefault();
    $drop.classList.add("active");
};

$drop.ondragleave = (e) => {
    e.preventDefault();
    $drop.classList.remove("active");
};

$drop.ondrop = (e) => {
    e.preventDefault();

    const files = e.dataTransfer.files;
    const file = files[0];

    if (!file.type.startsWith("image/")) {
        alert("이미지 파일만 가능합니다!");
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        const img = document.createElement("img");
        img.src = reader.result;
        img.style.maxWidth = "100%";
        img.style.maxHeight = "100%";

        $drop.innerHTML = ""; // h1 제거
        $drop.appendChild(img);
    };

    reader.readAsDataURL(file);

    $drop.classList.remove("active");
};


function resetDropbox() {
    $drop.innerHTML = "";

    const h1 =document.createElement("h1");
    h1.textContent = "이미지를 여기에 드래그 하세요"

    $drop.appendChild(h1);

    $drop.classList.remove("active");
}

$reset.addEventListener("click", () => {
    resetDropbox();
});