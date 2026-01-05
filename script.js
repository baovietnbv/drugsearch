let drugs = [];

fetch("drugs.json")
    .then(response => response.json())
    .then(data => {
        drugs = data;
        render(drugs);
    })
    .catch(error => {
        console.error("Lỗi tải dữ liệu:", error);
    });

const searchInput = document.getElementById("searchInput");
const groupFilter = document.getElementById("groupFilter");

searchInput.addEventListener("input", filterData);
groupFilter.addEventListener("change", filterData);

function filterData() {
    const keyword = searchInput.value.toLowerCase();
    const group = groupFilter.value;

    const filtered = drugs.filter(d =>
        (d.name.toLowerCase().includes(keyword) ||
         d.ingredient.toLowerCase().includes(keyword)) &&
        (group === "" || d.group === group)
    );

    render(filtered);
}

function render(list) {
    const container = document.getElementById("drugList");
    container.innerHTML = "";

    list.forEach(d => {
        container.innerHTML += `
            <div class="card">
                <h3>${d.name}</h3>
                <p><b>Nhóm thuốc:</b> ${d.group}</p>
                <p><b>Hoạt chất:</b> ${d.ingredient}</p>
                <p><b>Tác dụng:</b> ${d.effect}</p>
                <p><b>Chỉ định:</b> ${d.indication}</p>
                <p><b>Chống chỉ định:</b> ${d.contra}</p>
            </div>
        `;
    });
}
