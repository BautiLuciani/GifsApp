interface Props {
  colorClass: string;
}

const GifSkeleton = ({ colorClass }: Props) => {
  return (
    <div className={`gif-card skeleton ${colorClass}`}>
      <div className="skeleton-media" />
    </div>
  );
};

export default GifSkeleton;