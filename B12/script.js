const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const buttons = document.querySelectorAll(".buttons button");
 
imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
        previewImage.src = e.target.result;
        previewImage.style.display = "block";
        previewImage.style.filter = "none";
    };
    reader.readAsDataURL(file);
});

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        switch (filter) {
            case "grayscale":
                previewImage.style.filter = "grayscale(100%)";
                break;
            case "sepia":
                previewImage.style.filter = "sepia(100%)";
                break;
            case "invert":
                previewImage.style.filter = "invert(100%)";
                break;
            default:
                previewImage.style.filter = "none";
        }
    });
});
