(function () {
  const body = document.body;
  let apiResponse;
  const makeApiCall = async () => {
    const resp = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=100&page=1&sparkline=false"
    );
    const respJson = await resp.json();
    apiResponse = respJson;
    console.log(apiResponse);
    return respJson;
  };
  makeApiCall();

  const combineItems = () => {
    const combinedItem = document.getElementById("combinedItemsContainer");
    Array.from({ length: 10 }).forEach((_, index) => {
      combinedItem.append(itemsContainer);
    });
  };
  combineItems();
})();
