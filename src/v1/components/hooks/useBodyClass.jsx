import { useEffect } from 'react';

const useBodyClass = (classNames) => {
  useEffect(() => {
    const classes = Array.isArray(classNames)
      ? classNames
      : typeof classNames === "string"
        ? classNames.split(" ").filter(Boolean)
        : [];

    classes.forEach(cls => document.body.classList.add(cls));

    return () => {
      classes.forEach(cls => document.body.classList.remove(cls));
    };
  }, [classNames]);
};

export default useBodyClass;