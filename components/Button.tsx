import Image from "next/image";

type ButtonProps = {
  btnType?: "add" | "delete" | "edit";
  size?: "large" | "small";
  active?: boolean;
  onClick?: () => void;
};

export default function Button({
  btnType = "add",
  size = "large",
  active = false,
  onClick,
}: ButtonProps) {
  const isSmall = size === "small";
  const isDelete = btnType === "delete";
  const isEdit = btnType === "edit";

  // Button Color
  let colorStyle = "bg-slate-200 text-slate-900";

  if (isDelete) {
    colorStyle = "bg-rose-500 text-white";
  } else if (isEdit && active) {
    colorStyle = "bg-lime-300 text-slate-900";
  } else if (active) {
    colorStyle = "bg-violet-600 text-white";
  }

  // Button Name
  let buttonText = "추가하기";

  if (isDelete) {
    buttonText = "삭제하기";
  } else if (isEdit) {
    buttonText = "수정 완료";
  }

  // Button Size
  const smallStyle =
    "w-[54.78px] shadow-[1.22px_4px_0_0_var(--color-slate-900)]";

  const largeStyle =
    "w-[164.35px] shadow-[3.65px_4px_0_0_var(--color-slate-900)]";

  const sizeStyle = isSmall
    ? smallStyle
    : btnType === "add"
      ? `${smallStyle} min-[744px]:w-[164.35px] min-[744px]:shadow-[3.65px_4px_0_0_var(--color-slate-900)]`
      : largeStyle;

  // Button Icon
  let iconSrc = "/icons/Property 1=plus-dark.svg";

  if (isDelete) {
    iconSrc = "/icons/X.svg";
  } else if (isEdit) {
    iconSrc = "/icons/check.svg";
  } else if (active) {
    iconSrc = "/icons/Property 1=plus.svg";
  }
  return (
    <button
      type="button"
      aria-label={buttonText}
      className={`flex h-[52px] shrink-0 items-center justify-center gap-1 rounded-3xl border-2 border-slate-900 text-base font-bold leading-none ${sizeStyle} ${colorStyle} cursor-pointer`}
      onClick={onClick}
    >
      <Image src={iconSrc} alt="" width={16} height={16} />
      {!isSmall && (
        <span className={btnType === "add" ? "hidden min-[744px]:inline" : ""}>
          {buttonText}
        </span>
      )}
    </button>
  );
}
