let perBt = document.getElementById("per1Bt");
const family = document.getElementById("famlyBtn");
const perBox = document.getElementById("perBox");
const fmlyB = document.getElementById("femBox");
perBt.addEventListener("click", function () {
    perBox.classList.remove("hidden");
    fmlyB.classList.add("hidden");

    perBt.classList.add("bg-blue-500", "text-white");
    perBt.classList.remove("bg-gray-200")

   family.classList.remove("bg-blue-500", "text-white");
   family.classList.add("bg-gray-200");
     
    });

    family.addEventListener("click", function (){
        fmlyB.classList.remove("hidden");
        perBox.classList.add("hidden");

        family.classList.add("bg-blue-500", "text-white");
        family.classList.remove("bg-gray-200");

        perBt.classList.remove("bg-blue-500", "text-white");
        perBt.classList.add("bg-gray-200")
    })