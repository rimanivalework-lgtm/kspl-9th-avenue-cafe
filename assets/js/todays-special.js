
$(document).ready(function () {
  $.ajax({
    // url: "https://software.foodiisoftpro.com/public/api/popular-special-nkp?branch_id=8",
    url: BASE_URL + "popular-special-nkp?branch_id=8",
    method: "GET",
    dataType: "json",
    success: function (response) {
      let html = "";

      if (response.status && response.data.length > 0) {
        response.data.forEach((item, index) => {
          html += `
            <div class="dish-of-the-day " style="order: ${index + 1}; position: relative;">
              <div class="fs35 fw7 text-white text-center text-uppercase"
                style="position: absolute; left: 60%; top: 50%; transform: translate(-50%, -50%);">
                ${item.popular_dish}
              </div>
              <div class="dtd-first-section">
                <div class="dtd-img">
                  <div class="d-flex justify-content-center align-items-center">
                    <img src="${item.counter_image}" alt="" width="100%" />
                  </div>
                </div>
                <div class="dtd-first-sub-section"></div>
              </div>
            </div>
          `;
        });
      } else {
        html = `<div class="text-white text-center">No Data Found</div>`;
      }

      $(".content_center_dish").html(html);
    },
    error: function () {
      $(".content_center_dish").html(`<div class="text-white text-center">Error fetching data</div>`);
    }
  });
});