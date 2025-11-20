import axios from "axios";
import React, { useEffect, useState } from "react";

const Work3 = () => {
  const [info, setInfo] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        console.log(res.data.products);
        setInfo(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      Product Information :
      <ol>
        {info.slice(-5).map((v, i) => {
          return (
            <li>
              Title:{v.title} <br />
              Brand:{v.brand} <br />
              Dimensions:{" "}
              <ul>
                <li>Width:{v.dimensions.width}</li>
                <li>Height:{v.dimensions.height}</li>
                <li>Depth:{v.dimensions.depth}</li>
              </ul>{" "}
              <br />
              Images:{" "}
              {v.images.map((url: any) => {
                return (
                  <img src={url} alt="image" width="100px" height="100px" />
                );
              })}{" "}
              <br />
              Reviews:{" "}
              {v.reviews.map((rev: any) => {
                return (
                  <p>
                    Rating :{rev.rating} Date : {rev.date}
                  </p>
                );
              })}
            </li>
          );
        })}
      </ol>
    </>
  );
};

export default Work3;
