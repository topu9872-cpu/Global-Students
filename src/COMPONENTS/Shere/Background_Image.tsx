const Background_Image = ({url}:{url:string}) => {
  return (
    <div> <div
          className="
            absolute inset-0 -z-20 bg-no-repeat
            bg-size-[auto_75%] sm:bg-cover bg-position-[82%_center]
            sm:bg-position-[78%_center]
           lg:bg-top-right
          "
          style={{
            backgroundImage:
              `url(${url})`,
          }}
        />

        {/* READABILITY OVERLAY (Stronger on mobile so text stays crisp over the background) */}
        {/* IMAGE CLARITY OVERLAY */}
<div
  className="
    absolute inset-0 -z-10
    bg-linear-to-b
    from-[#EEF6FF]/45
    via-[#EEF6FF]/25
    to-[#0F766E]/10
    sm:bg-linear-to-r
    sm:from-[#EEF6FF]/55
    sm:via-[#EEF6FF]/25
    sm:to-transparent
    lg:from-[#EEF6FF]/45
    lg:via-[#EEF6FF]/15
    lg:to-transparent
    pointer-events-none
  "
/>
</div>
  );
};

export default Background_Image;