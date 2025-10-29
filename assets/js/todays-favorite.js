
$(document).ready(function () {
  // Step 1: Fetch today's favorites
  $.ajax({
    // url: "https://software.foodiisoftpro.com/public/api/todays-favorites-nkp?branch_id=8",
    url: BASE_URL + "todays-favorites-nkp?branch_id=8",
    method: "GET",
    dataType: "json",
    success: function (response) {
      if (response.status && response.data.length > 0) {
        const favoriteItem = response.data[0]; // first record
        const favoriteCounterName = favoriteItem.counter_name.trim().toLowerCase();

        // Step 2: Fetch data from second API that includes 'popular_dish'
        $.ajax({
          // url: "https://software.foodiisoftpro.com/public/api/popular-special-nkp?branch_id=8",
          url: BASE_URL + "popular-special-nkp?branch_id=8",
          method: "GET",
          dataType: "json",
          success: function (dishResponse) {
            let popularDish = "";

            if (dishResponse.status && dishResponse.data.length > 0) {
              // Match counter_name (case-insensitive)
              const matchedCounter = dishResponse.data.find(
                (c) => c.counter_name.trim().toLowerCase() === favoriteCounterName
              );
              if (matchedCounter) {
                popularDish = matchedCounter.popular_dish || "";
              }
            }

            // Step 3: Build the HTML block
            const html = `
              <div class="favorite-block mt-5">
                <!-- Big image area -->
                <div class="border border-3 border-white w-100 mb-3" style="height: 800px;">
                  <img class="img-fluid" src="${favoriteItem.counter_image}" alt="${favoriteItem.counter_name}" width="100%" style="object-fit: cover; height: 750px;" />
                </div>
                <hr class="dotted-hr" />

                <!-- Most Popular Counter -->
                <div class="d-flex justify-content-center">
                  <div class="border border-white border-3 w-100">
                    <div class="bg-white py-2 text-center fs70">Most Popular Counter</div>
                    <div class="text-white text-center fs70 py-5 popularc paddbot200">
                      ${favoriteItem.counter_name}
                    </div>
                  </div>
                </div>
                <hr class="dotted-hr" />

                <!-- Most Popular Dish -->
                <div class="d-flex justify-content-center">
                  <div class="border border-white border-3 w-100">
                    <div class="bg-white py-2 text-center fs70">Most Popular Dish</div>
                    <div class="text-white text-center fs70 py-5 populard paddbot200">
                      ${popularDish || "N/A"}
                    </div>
                  </div>
                </div>
                <hr class="dotted-hr" />

                <!-- Small logo / image area -->
                <div class=" text-center paddbot200">
                   <img class="w-50 mx-auto text-center" src="https://foodiisoftpro.com/access/uptown/assets/img/9thAvenueCafe_Logo_FA-01.png" alt="${favoriteItem.counter_name}"   />
                </div>
              </div>
            `;

            $(".sub-third-section-favorite").html(html);
          },
          error: function () {
            $(".sub-third-section-favorite").html(`<div class="text-white text-center">Error fetching dish data</div>`);
          },
        });
      } else {
        $(".sub-third-section-favorite").html(`<div class="text-white text-center">No Data Found</div>`);
      }
    },
    error: function () {
      $(".sub-third-section-favorite").html(`<div class="text-white text-center">Error fetching favorite data</div>`);
    },
  });
});