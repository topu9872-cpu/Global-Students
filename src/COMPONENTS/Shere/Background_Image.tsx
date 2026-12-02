const Background_Image = ({
  url,
  cover = false,
  showOverlay = true,
  imagePosition,
}: {
  url: string;
  cover?: boolean;
  showOverlay?: boolean;
  imagePosition?: string;
}) => {
  return (
    <div>
      {/* BACKGROUND IMAGE */}
      <div
        className="
          absolute inset-0 -z-20
          bg-no-repeat

          bg-size-[auto_65%]
          bg-position-[85%_center]

          sm:bg-size-[auto_80%]
          sm:bg-position-[90%_center]

          md:bg-size-[auto_90%]
          md:bg-position-[85%_center]

          lg:bg-size-[auto_100%]
          lg:bg-position-[right_center]

          xl:bg-cover
          xl:bg-position-[center_45%]
        "
        style={{
          backgroundImage: `url(${url})`,
          backgroundSize: cover ? "cover" : undefined,
          backgroundPosition: imagePosition,
        }}
      />

      {/* READABILITY + IMAGE CLARITY OVERLAY */}
      {showOverlay && (
        <div
          className="
          absolute inset-0 -z-10
          pointer-events-none

          bg-linear-to-b
          from-[#EEF6FF]/50
          via-[#EEF6FF]/30
          to-[#0F766E]/10

          sm:bg-linear-to-r
          sm:from-[#EEF6FF]/65
          sm:via-[#EEF6FF]/30
          sm:to-transparent

          md:from-[#EEF6FF]/70
          md:via-[#EEF6FF]/35
          md:to-transparent

          lg:from-[#EEF6FF]/65
          lg:via-[#EEF6FF]/20
          lg:to-transparent

          xl:from-[#EEF6FF]/55
          xl:via-[#EEF6FF]/10
          xl:to-transparent
        "
        />
      )}
    </div>
  );
};

export default Background_Image;
