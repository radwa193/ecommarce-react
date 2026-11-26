export default function Rating({ value }: { value: number }) {
  return (
    <span className="text-yellow-400 text-xs">
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          className={
            value >= star
              ? "fa-solid fa-star"
              : value >= star - 0.5
              ? "fa-solid fa-star-half-stroke"
              : "fa-regular fa-star"
          }
        ></i>
      ))}
    </span>
  );
}
