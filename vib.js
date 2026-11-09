const searchInput = document.getElementById("searchInput");
const product = document.querySelectorAll(".product-card");

const allPhone = document.getElementById("allPhone");
const under = document.getElementById("under");
const over = document.getElementById("over");

const norResults = document.getElementById("norResults");

let currentFilter = "all";

// دالة البحث والفلترة
function filterPhones(type) {
    const searchText = searchInput.value.toLowerCase();
    let found = false;

    product.forEach(function(card) {
        const productName = card
            .querySelector("h3")
            .textContent
            .toLowerCase();

        const priceText = card
            .querySelector(".product-info p")
            .textContent;

        const price = Number(priceText.replace(/[^0-9]/g, ""));

        const nameMatches = productName.includes(searchText);

        const priceMatches =
            type === "all" ||
            (type === "under" && price < 3000) ||
            (type === "over" && price >= 3000);

        if (nameMatches && priceMatches) {
            card.style.display = "flex";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    // إظهار أو إخفاء رسالة عدم وجود نتائج
    norResults.style.display = found ? "none" : "block";
}

// زر جميع الهواتف
allPhone.addEventListener("click", function() {
    currentFilter = "all";
    filterPhones(currentFilter);
    
 updateActiveButton(allPhone)
});

// زر أقل من 3000 درهم
under.addEventListener("click", function() {
    currentFilter = "under";
    filterPhones(currentFilter);
     updateActiveButton(under)
});

// زر 3000 درهم أو أكثر
over.addEventListener("click", function() {
    currentFilter = "over";
    filterPhones(currentFilter);
    updateActiveButton(over)
});

// البحث بالاسم مع الاحتفاظ بالفلتر المختار
searchInput.addEventListener("input", function() {
    filterPhones(currentFilter);
});

// عرض جميع الهواتف عند فتح الصفحة
filterPhones(currentFilter)

function updateActiveButton(button){
    document.querySelectorAll(".butPhone").forEach(function(btn){
        btn.classList.remove("active")
    })
    button.classList.add("active")
}
// filterPhones(currentFilter)
// updateActiveButton(allPhone)