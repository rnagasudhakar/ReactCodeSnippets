import * as React from "react";

export const RaceRemoval = ({ id }) => {
  const [data, setData] = React.useState();

  React.useEffect(() => {
    let flg = true;
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/todos${id}`
        );
        const jsonResponse = response.json();
        if (flg) {
          setData(jsonResponse);
        }
      } catch (e) {
        console.error(e);
      }
    };

    fetchData();

    return () => {
      flg = false;
    };
  }, [id]);

  React.useEffect(() => {
    const abortController = new AbortController();
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/todos${id}`,
          {
            signal: abortController.signal,
          }
        );
        const responseJson = await response.json();
        setData(responseJson);
      } catch (e) {
        console.error(e);
      }
    };
    fetchData();
    return () => {
      abortController.abort();
    };
  }, [id]);

  return <div>{data}</div>;
};
