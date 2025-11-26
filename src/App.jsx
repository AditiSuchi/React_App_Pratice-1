import Section1 from "./assets/components/section1/section1";
import Section2 from "./assets/components/section2/section2";

const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      tag: "Lavender",
    },
    {
      img: "https://media.istockphoto.com/id/1066631596/photo/festive-christmas-candle-holiday-winter-decoration-candlelight-with-sparkle-lights.webp?a=1&s=612x612&w=0&k=20&c=CZfH8w7SCyHoHkPpAuUqPqY75zeQnMXmnNNfZDNI0ew=",
      intro: "",
      tag: "PineNut",
    },
    {
      img: "https://images.unsplash.com/photo-1716819781024-6cb239f80892?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8",
      intro: "",
      tag: "FirtsRain",
    },
    {
      img: "https://media.istockphoto.com/id/1496784498/photo/soy-wax-candles-assorted-handmade-aroma-candles.webp?a=1&b=1&s=612x612&w=0&k=20&c=RPmsJR3JvyVm7woA6LWVlBZWXtwFwFgF2wjV85cAynI=",
      intro: "",
      tag: "Valenia",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1664372356642-fa551f02489d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI4fHx8ZW58MHx8fHx8",
      intro: "",
      tag: "LoverForLover",
    },
  ];
  return (
    <>
      <div>
        <Section1 users={users} />
        <Section2 />
      </div>
    </>
  );
};

export default App;
