
$(document).ready(function () {
  $.ajax({
    // url: "https://software.foodiisoftpro.com/public/api/counter-order-nkp?branch_id=8",
    url: BASE_URL + "counter-order-nkp?branch_id=8",
    method: "GET",
    dataType: "json",
    success: function (response) {
      let html = "";

      if (response.status && response.data.length > 0) {
        html += `
          <div class="d-flex justify-content-start align-items-center">
            <div class="w-75">
              <div class="d-sm-block d-flex justify-content-between">
        `;

        const half = Math.ceil(response.data.length / 2);
        const firstHalf = response.data.slice(0, half);
        const secondHalf = response.data.slice(half);

        function buildGroup(items) {
          let groupHTML = `<div class="d-sm-flex justify-content-between">`;
          items.forEach(item => {
            groupHTML += `
              <div class="me-sm-5 mb-3">
                <div class="d-flex justify-content-center">
                  <div class="bg-white px-2 py-1 w130">
                    <div class="d-flex justify-content-center align-items-center">
                      <img src="${item.image}" alt="${item.counter_name}" width="100%" class="second-section-icon">
                    </div>
                  </div>
                  <div class="border border-1 border-start-0 w130">
                    <div class="d-flex justify-content-center align-items-center h-100 fs60 fw-bold">
                      ${item.total_order}
                    </div>
                  </div>
                </div>
              </div>
            `;
          });
          groupHTML += `</div>`;
          return groupHTML;
        }

        html += buildGroup(firstHalf);
        html += buildGroup(secondHalf);

        html += `
              </div>
            </div>
          </div>
        `;
      } else {
        html = "<p class='text-center text-white'>No data found.</p>";
      }

      // ✅ Append same HTML to 3 different sections
      $("#counterList1, #counterList2, #counterList3").html(html);
    },
    error: function () {
      $("#counterList1, #counterList2, #counterList3").html("<p class='text-center text-danger'>Failed to load data.</p>");
    }
  });
});