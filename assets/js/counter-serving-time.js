

$(document).ready(function () {
  $.ajax({
    // url: "https://software.foodiisoftpro.com/public/api/counter-queue-nkp?branch_id=8",
    url: BASE_URL + "counter-queue-nkp?branch_id=8",
    method: "GET",
    dataType: "json",
    success: function (response) {
      let html = "";

      if (response.status && response.data.length > 0) {
        response.data.forEach((item, index) => {
          html += `
            <div class="d-flex  justify-content-center marbot-40 queue-${item.counter_id}" style="order: ${index + 1};" >
              <div class="d-flex flex-column justify-content-center pe-lg-5 pe-2 pb-4">
                <div class="d-flex bg-white py-1 px-5 dish-box1 mb-3">
                  <img style="object-fit: cover; height: auto;" src="${item.counter_image}" alt="${item.counter_name}" width="100%"  />
                </div>
              </div>
              <div class="d-flex flex-column justify-content-center ps-lg-5 ps-2 pb-4" style="border-left: 7px dotted white">
                <div class="d-flex justify-content-center bg-white py-1 px-5 dish-box2 mb-3">
                  <div class="fs70 fw7 text-center py-lg-3 py-1 queueval-${item.counter_id}">
                    ${item.queue_time}
                  </div>
                </div>
              </div>
            </div>
          `;
        });
      } else {
        html = `<div class="text-white text-center">No Data Found</div>`;
      }

      $(".content_center_time").html(html);
    },
    error: function () {
      $(".content_center_time").html(`<div class="text-white text-center">Error fetching data</div>`);
    }
  });
});